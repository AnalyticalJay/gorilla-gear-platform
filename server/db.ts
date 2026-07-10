import { eq, and, like, desc, count, asc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, profiles, InsertProfile, quotes, orders, ambassadors, commissions, products, categories, brands, productImages } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
      email: user.email || "",
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.email !== undefined) {
      values.email = user.email || "";
      updateSet.email = user.email || "";
    }

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (user.status !== undefined) {
      values.status = user.status;
      updateSet.status = user.status;
    } else if (user.openId === ENV.ownerOpenId) {
      values.status = 'approved';
      updateSet.status = 'approved';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createProfile(userId: number, profile: Omit<InsertProfile, 'userId'>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(profiles).values({
    ...profile,
    userId,
  });

  return result;
}

export async function getProfileByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateUserStatus(userId: number, status: "pending" | "approved" | "rejected" | "suspended") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(users).set({ status }).where(eq(users.id, userId));
}

export async function updateUserRole(userId: number, role: "visitor" | "customer" | "ambassador" | "admin") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(users).set({ role }).where(eq(users.id, userId));
}

export async function getPendingUsers() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(users)
    .where(and(eq(users.status, "pending"), eq(users.role, "customer")))
    .limit(100);

  return result;
}

export async function getUserWithProfile(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (!user.length) return null;

  const profile = await getProfileByUserId(userId);

  return {
    ...user[0],
    profile,
  };
}

// Quote functions
export async function createQuote(input: {
  userId: number;
  items: Array<{ productId: number; quantity: number; unitPrice: number }>;
  referralCode?: string;
  notes?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const subtotal = input.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const shippingCost = input.referralCode ? 0 : 100;
  const total = subtotal + shippingCost;

  const result = await db.insert(quotes).values({
    userId: input.userId,
    status: "submitted",
    subtotal: subtotal.toString(),
    shippingCost: shippingCost.toString(),
    totalAmount: total.toString(),
    referralCode: input.referralCode || null,
    adminNotes: input.notes || null,
    submittedAt: new Date(),
  } as any);

  return result;
}

export async function getQuotesByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(quotes)
    .where(eq(quotes.userId, userId))
    .limit(100);

  return result;
}

export async function getPendingQuotes() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(quotes)
    .where(eq(quotes.status, "submitted"))
    .limit(100);

  return result;
}

export async function getAllQuotes() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(quotes)
    .limit(1000);

  return result;
}

export async function updateQuoteStatus(quoteId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(quotes).set({ status } as any).where(eq(quotes.id, quoteId));
}

// Order functions
export async function createOrder(input: {
  userId: number;
  quoteId: number;
  totalAmount: number;
  status: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(orders).values({
    userId: input.userId,
    quoteId: input.quoteId,
    totalAmount: input.totalAmount.toString(),
    status: input.status,
    subtotal: "0",
    shippingCost: "0",
  } as any);

  return result;
}

export async function getOrdersByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(orders)
    .where(eq(orders.userId, userId))
    .limit(100);

  return result;
}

export async function updateOrderStatus(orderId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(orders).set({ status } as any).where(eq(orders.id, orderId));
}

// Ambassador functions
export async function createAmbassador(input: {
  userId: number;
  referralCode: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(ambassadors).values({
    userId: input.userId,
    referralCode: input.referralCode,
    totalCommissionEarned: "0",
    totalCommissionPaid: "0",
  } as any);

  return result;
}

export async function getAmbassadorByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(ambassadors)
    .where(eq(ambassadors.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getAmbassadorByReferralCode(referralCode: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(ambassadors)
    .where(eq(ambassadors.referralCode, referralCode))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

// Commission functions
export async function createCommission(input: {
  ambassadorId: number;
  orderId: number;
  amount: number;
  rate?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(commissions).values({
    ambassadorId: input.ambassadorId,
    orderId: input.orderId,
    amount: input.amount.toString(),
    rate: input.rate ? input.rate.toString() : "5.00",
    status: "pending",
  } as any);

  return result;
}

export async function getCommissionsByAmbassadorId(ambassadorId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(commissions)
    .where(eq(commissions.ambassadorId, ambassadorId))
    .limit(100);

  return result;
}

export async function updateCommissionStatus(commissionId: number, status: "pending" | "approved" | "awaiting_payment" | "paid" | "cancelled") {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(commissions).set({ status }).where(eq(commissions.id, commissionId));
}

// Quote amendment
export async function updateQuote(quoteId: number, updates: {
  subtotal?: string;
  shippingCost?: string;
  totalAmount?: string;
  adminNotes?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(quotes).set(updates as any).where(eq(quotes.id, quoteId));
}

// Payment notification
export async function updateOrderPaymentStatus(orderId: number, paymentStatus: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(orders).set({ paymentStatus } as any).where(eq(orders.id, orderId));
}

// Ambassador creation
export async function promoteToAmbassador(userId: number, referralCode: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Update user role
  await db.update(users).set({ role: "ambassador" }).where(eq(users.id, userId));

  // Create ambassador profile
  const result = await db.insert(ambassadors).values({
    userId,
    referralCode,
    totalCommissionEarned: "0",
    totalCommissionPaid: "0",
  } as any);

  return result;
}

// Shipping updates
export async function updateOrderShipping(orderId: number, courierName: string, trackingNumber: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(orders).set({
    courierName,
    trackingNumber,
    status: "shipped",
  } as any).where(eq(orders.id, orderId));
}

// Commission cancellation
export async function cancelCommissionOnOrderCancellation(orderId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Find commissions for this order
  const orderCommissions = await db
    .select()
    .from(commissions)
    .where(eq(commissions.orderId, orderId));

  // Cancel all commissions
  for (const commission of orderCommissions) {
    await db.update(commissions)
      .set({ status: "cancelled" })
      .where(eq(commissions.id, commission.id));
  }
}

// Product queries
export async function getAllCategories() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(categories)
    .where(eq(categories.isActive, true))
    .orderBy(categories.name);

  return result;
}

export async function getAllBrands() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(brands)
    .where(eq(brands.isActive, true))
    .orderBy(brands.name);

  return result;
}

export async function getProducts(filters?: {
  search?: string;
  categoryId?: number;
  brandId?: number;
  limit?: number;
  offset?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const whereConditions: any[] = [eq(products.isActive, true)];

  if (filters?.categoryId) {
    whereConditions.push(eq(products.categoryId, filters.categoryId));
  }

  if (filters?.brandId) {
    whereConditions.push(eq(products.brandId, filters.brandId));
  }

  if (filters?.search) {
    whereConditions.push(like(products.name, `%${filters.search}%`));
  }

  const limit = filters?.limit || 50;
  const offset = filters?.offset || 0;

  const result = await db
    .select()
    .from(products)
    .where(and(...whereConditions))
    .orderBy(desc(products.isFeatured), products.name)
    .limit(limit)
    .offset(offset);

  return result;
}

export async function getProductById(productId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(products)
    .where(and(eq(products.id, productId), eq(products.isActive, true)))
    .limit(1);

  return result.length > 0 ? result[0] : null;
}

export async function getProductImages(productId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(productImages)
    .where(eq(productImages.productId, productId))
    .orderBy(productImages.sortOrder);

  return result;
}


export async function updateProduct(productId: number, updates: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const updateData: any = {};
  if (updates.name) updateData.name = updates.name;
  if (updates.price) updateData.price = updates.price;
  if (updates.stockQuantity !== undefined) updateData.stockQuantity = updates.stockQuantity;
  if (updates.description) updateData.description = updates.description;
  
  await db
    .update(products)
    .set(updateData)
    .where(eq(products.id, productId));
}

export async function deleteProduct(productId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .update(products)
    .set({ isActive: false })
    .where(eq(products.id, productId));
}

export async function addProductImage(productId: number, imageUrl: string, altText?: string, sortOrder: number = 0) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(productImages).values({
    productId,
    imageUrl,
    altText: altText || '',
    sortOrder,
  });
}

export async function deleteProductImage(imageId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .delete(productImages)
    .where(eq(productImages.id, imageId));
}

export async function updateProductImageOrder(imageId: number, sortOrder: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .update(productImages)
    .set({ sortOrder })
    .where(eq(productImages.id, imageId));
}



// Payment proof management
export async function updatePaymentProof(
  orderId: number,
  proofFileKey: string,
  proofFileUrl: string,
  proofFileName: string,
  proofMimeType: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  
  await db.update(payments).set({
    proofFileKey,
    proofFileUrl,
    proofFileName,
    proofMimeType,
  } as any).where(eq(payments.orderId, orderId));
}

export async function verifyPaymentProof(orderId: number, verifiedBy: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  
  await db.update(payments).set({
    proofVerified: true,
    proofVerifiedAt: new Date(),
    proofVerifiedBy: verifiedBy,
  } as any).where(eq(payments.orderId, orderId));
}

export async function getPendingPaymentProofs() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments, orders, users } = await import("../drizzle/schema");
  const { eq, and, isNull } = await import("drizzle-orm");
  
  return await db.select({
    payment: payments,
    order: orders,
    customer: users,
  }).from(payments)
    .leftJoin(orders, eq(payments.orderId, orders.id))
    .leftJoin(users, eq(orders.userId, users.id))
    .where(and(
      eq(payments.proofVerified, false),
      isNull(payments.proofFileKey)
    )) as any;
}

export async function getPaymentProofsByStatus(verified: boolean) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments, orders, users } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  
  return await db.select({
    payment: payments,
    order: orders,
    customer: users,
  }).from(payments)
    .leftJoin(orders, eq(payments.orderId, orders.id))
    .leftJoin(users, eq(orders.userId, users.id))
    .where(eq(payments.proofVerified, verified)) as any;
}


// OCR Payment Extraction
export async function updatePaymentExtraction(
  orderId: number,
  extractedAmount: string | null,
  extractedDate: string | null,
  extractionConfidence: number,
  extractionStatus: string,
  extractionNotes: string | null
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  
  await db.update(payments).set({
    extractedAmount: extractedAmount ? parseFloat(extractedAmount) : null,
    extractedDate: extractedDate || null,
    extractionConfidence: extractionConfidence,
    extractionStatus: extractionStatus as any,
    extractionNotes: extractionNotes,
  } as any).where(eq(payments.orderId, orderId));
}

export async function getPaymentWithExtraction(orderId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments, orders } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  
  const result = await db.select({
    payment: payments,
    order: orders,
  }).from(payments)
    .leftJoin(orders, eq(payments.orderId, orders.id))
    .where(eq(payments.orderId, orderId));
  
  return result[0] || null;
}

export async function getPaymentsPendingExtraction() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments, orders } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  
  return await db.select({
    payment: payments,
    order: orders,
  }).from(payments)
    .leftJoin(orders, eq(payments.orderId, orders.id))
    .where(eq(payments.extractionStatus, "pending")) as any;
}


export async function getPaymentExtractionsByStatus(status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const { payments, orders, users } = await import("../drizzle/schema");
  const { eq } = await import("drizzle-orm");
  
  return await db.select({
    payment: payments,
    order: orders,
    customer: users,
  }).from(payments)
    .leftJoin(orders, eq(payments.orderId, orders.id))
    .leftJoin(users, eq(orders.userId, users.id))
    .where(eq(payments.extractionStatus, status as any)) as any;
}


export async function getQuoteById(quoteId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  const { eq } = await import('drizzle-orm');
  const quote = await db.select().from(quotes).where(eq(quotes.id, quoteId)).limit(1);
  return quote[0] || null;
}

export async function createOrderFromQuote(quoteId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');

  const quote = await getQuoteById(quoteId);
  if (!quote) throw new Error('Quote not found');

  const { eq } = await import('drizzle-orm');
  const { quoteItems: quoteItemsTable, orderItems: orderItemsTable } = await import('../drizzle/schema');

  const result = await db.insert(orders).values({
    quoteId,
    userId,
    status: 'awaiting_eft',
    subtotal: (quote.subtotal as string) || '0',
    shippingCost: (quote.shippingCost as string) || '0',
    discount: (quote.discount as string) || '0',
    totalAmount: (quote.totalAmount as string),
  }).$returningId();

  const orderId = result[0]?.id;
  if (!orderId) throw new Error('Failed to create order');

  const items = await db.select().from(quoteItemsTable).where(eq(quoteItemsTable.quoteId, quoteId));
  
  for (const item of items) {
    const lineTotal = (Number(item.quantity) * Number(item.unitPrice)).toString();
    await db.insert(orderItemsTable).values({
      orderId,
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      lineTotal,
    });
  }

  return orderId;
}
