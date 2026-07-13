import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { eq, inArray } from 'drizzle-orm';
import * as schema from './drizzle/schema.ts';

const DATABASE_URL = process.env.DATABASE_URL;

async function seedTestData() {
  const connection = await mysql.createConnection(DATABASE_URL);
  const db = drizzle(connection, { schema, mode: 'default' });

  console.log('🌱 Starting test data seed...\n');

  try {
    // Check if test data already exists
    const existingUsers = await db.select().from(schema.users).where(
      inArray(schema.users.email, ['pending@test.com', 'approved@test.com', 'ambassador@test.com', 'admin@test.com'])
    );

    if (existingUsers.length > 0) {
      console.log('⚠️  Test data already exists. Skipping seed.\n');
      console.log('🔐 Test Credentials:');
      console.log('  Pending Customer: pending@test.com');
      console.log('  Approved Customer: approved@test.com');
      console.log('  Ambassador: ambassador@test.com');
      console.log('  Admin: admin@test.com');
      await connection.end();
      return;
    }

    // 1. Create test users (pending, approved, ambassador, admin)
    console.log('📝 Creating test users...');
    
    const testUsers = [
      {
        openId: 'test-pending-' + Date.now() + '-1',
        email: 'pending@test.com',
        name: 'Pending Customer',
        role: 'customer',
        status: 'pending',
      },
      {
        openId: 'test-approved-' + Date.now() + '-2',
        email: 'approved@test.com',
        name: 'Approved Customer',
        role: 'customer',
        status: 'approved',
      },
      {
        openId: 'test-ambassador-' + Date.now() + '-3',
        email: 'ambassador@test.com',
        name: 'Brand Ambassador',
        role: 'ambassador',
        status: 'approved',
      },
      {
        openId: 'test-admin-' + Date.now() + '-4',
        email: 'admin@test.com',
        name: 'Admin User',
        role: 'admin',
        status: 'approved',
      },
    ];

    await db.insert(schema.users).values(testUsers);
    console.log(`✅ Created ${testUsers.length} test users\n`);

    // Get user IDs for reference
    const users = await db.select().from(schema.users).where(
      inArray(schema.users.email, ['pending@test.com', 'approved@test.com', 'ambassador@test.com', 'admin@test.com'])
    );
    
    const userMap = {};
    users.forEach(u => {
      userMap[u.email] = u.id;
    });

    // 2. Create profiles for users
    console.log('👤 Creating user profiles...');
    
    const profiles = [
      {
        userId: userMap['pending@test.com'],
        firstName: 'John',
        lastName: 'Pending',
        phone: '+27123456789',
        company: 'Pending Gym',
        addressLine1: '123 Main St',
        city: 'Johannesburg',
        province: 'Gauteng',
        postalCode: '2000',
        country: 'South Africa',
        ageConfirmed: true,
        termsAccepted: true,
      },
      {
        userId: userMap['approved@test.com'],
        firstName: 'Jane',
        lastName: 'Approved',
        phone: '+27987654321',
        company: 'Approved Fitness',
        addressLine1: '456 Oak Ave',
        city: 'Cape Town',
        province: 'Western Cape',
        postalCode: '8000',
        country: 'South Africa',
        ageConfirmed: true,
        termsAccepted: true,
      },
      {
        userId: userMap['ambassador@test.com'],
        firstName: 'Alex',
        lastName: 'Ambassador',
        phone: '+27555555555',
        company: 'Fit Life Co',
        addressLine1: '789 Elm St',
        city: 'Pretoria',
        province: 'Gauteng',
        postalCode: '0001',
        country: 'South Africa',
        ageConfirmed: true,
        termsAccepted: true,
      },
      {
        userId: userMap['admin@test.com'],
        firstName: 'Admin',
        lastName: 'User',
        phone: '+27111111111',
        company: 'Gorilla Gear',
        addressLine1: '999 Admin St',
        city: 'Johannesburg',
        province: 'Gauteng',
        postalCode: '2050',
        country: 'South Africa',
        ageConfirmed: true,
        termsAccepted: true,
      },
    ];

    await db.insert(schema.profiles).values(profiles);
    console.log(`✅ Created ${profiles.length} user profiles\n`);

    // 3. Create brands
    console.log('🏷️  Creating product brands...');
    
    const brands = [
      {
        name: 'Optimum Nutrition',
        slug: 'optimum-nutrition',
        description: 'Premium protein and supplement brand',
        isActive: true,
      },
      {
        name: 'MyProtein',
        slug: 'myprotein',
        description: 'High-quality sports nutrition',
        isActive: true,
      },
      {
        name: 'MuscleTech',
        slug: 'muscletech',
        description: 'Advanced performance supplements',
        isActive: true,
      },
    ];

    await db.insert(schema.brands).values(brands);
    const brandRecords = await db.select().from(schema.brands);
    const brandMap = {};
    brandRecords.forEach(b => {
      brandMap[b.slug] = b.id;
    });
    console.log(`✅ Created ${brands.length} brands\n`);

    // 4. Create categories
    console.log('📂 Creating product categories...');
    
    const categories = [
      {
        name: 'Protein Powder',
        slug: 'protein-powder',
        description: 'Whey, casein, and plant-based proteins',
        isActive: true,
      },
      {
        name: 'Pre-Workout',
        slug: 'pre-workout',
        description: 'Energy and performance boosters',
        isActive: true,
      },
      {
        name: 'BCAA',
        slug: 'bcaa',
        description: 'Branched-chain amino acids',
        isActive: true,
      },
      {
        name: 'Vitamins & Minerals',
        slug: 'vitamins-minerals',
        description: 'Essential micronutrients',
        isActive: true,
      },
    ];

    await db.insert(schema.categories).values(categories);
    const categoryRecords = await db.select().from(schema.categories);
    const categoryMap = {};
    categoryRecords.forEach(c => {
      categoryMap[c.slug] = c.id;
    });
    console.log(`✅ Created ${categories.length} categories\n`);

    // 5. Create products
    console.log('🛍️  Creating test products...');
    
    const products = [
      {
        name: 'Gold Standard Whey Protein',
        slug: 'gold-standard-whey',
        sku: 'ON-GSW-2LB',
        description: 'Premium whey protein isolate',
        price: '89.99',
        stockQuantity: 100,
        brandId: brandMap['optimum-nutrition'],
        categoryId: categoryMap['protein-powder'],
        dosageInfo: '25g protein per serving',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'MyProtein Impact Whey',
        slug: 'myprotein-impact-whey',
        sku: 'MP-IW-2.5KG',
        description: 'High-quality whey protein concentrate',
        price: '74.99',
        stockQuantity: 150,
        brandId: brandMap['myprotein'],
        categoryId: categoryMap['protein-powder'],
        dosageInfo: '21g protein per serving',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'MuscleTech Nitro-Tech',
        slug: 'muscletech-nitro-tech',
        sku: 'MT-NT-4LB',
        description: 'Advanced whey protein formula',
        price: '99.99',
        stockQuantity: 75,
        brandId: brandMap['muscletech'],
        categoryId: categoryMap['protein-powder'],
        dosageInfo: '30g protein per serving',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Optimum Nutrition Gold Pre-Workout',
        slug: 'on-gold-pre',
        sku: 'ON-GPW-300G',
        description: 'Explosive pre-workout energy',
        price: '49.99',
        stockQuantity: 80,
        brandId: brandMap['optimum-nutrition'],
        categoryId: categoryMap['pre-workout'],
        dosageInfo: '1 scoop per serving',
        isActive: true,
        isFeatured: true,
      },
      {
        name: 'MyProtein BCAA 2:1:1',
        slug: 'myprotein-bcaa',
        sku: 'MP-BCAA-500G',
        description: 'Essential amino acid blend',
        price: '34.99',
        stockQuantity: 120,
        brandId: brandMap['myprotein'],
        categoryId: categoryMap['bcaa'],
        dosageInfo: '5g BCAA per serving',
        isActive: true,
        isFeatured: false,
      },
      {
        name: 'Optimum Nutrition Multivitamin',
        slug: 'on-multivitamin',
        sku: 'ON-MV-100T',
        description: 'Complete daily multivitamin',
        price: '29.99',
        stockQuantity: 200,
        brandId: brandMap['optimum-nutrition'],
        categoryId: categoryMap['vitamins-minerals'],
        dosageInfo: '1 tablet daily',
        isActive: true,
        isFeatured: false,
      },
    ];

    await db.insert(schema.products).values(products);
    const productRecords = await db.select().from(schema.products);
    const productMap = {};
    productRecords.forEach(p => {
      productMap[p.sku] = p.id;
    });
    console.log(`✅ Created ${products.length} test products\n`);

    // 6. Create quotes for approved customer
    console.log('📋 Creating test quotes...');
    
    const approvedUserId = userMap['approved@test.com'];
    const quotes = [
      {
        userId: approvedUserId,
        status: 'submitted',
        notes: 'Bulk order for gym',
        subtotal: '449.95',
        shippingCost: '50.00',
        discount: '0.00',
        totalAmount: '499.95',
        submittedAt: new Date(),
      },
      {
        userId: approvedUserId,
        status: 'approved',
        notes: 'Regular monthly supply',
        subtotal: '179.98',
        shippingCost: '30.00',
        discount: '20.00',
        totalAmount: '189.98',
        approvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        approvedBy: userMap['admin@test.com'],
      },
    ];

    await db.insert(schema.quotes).values(quotes);
    const quoteRecords = await db.select().from(schema.quotes).where(
      eq(schema.quotes.userId, approvedUserId)
    );
    console.log(`✅ Created ${quoteRecords.length} test quotes\n`);

    // 7. Create quote items
    console.log('📦 Creating quote items...');
    
    const quoteItems = [
      // First quote items
      {
        quoteId: quoteRecords[0].id,
        productId: productMap['ON-GSW-2LB'],
        quantity: 3,
        unitPrice: '89.99',
        lineTotal: '269.97',
      },
      {
        quoteId: quoteRecords[0].id,
        productId: productMap['ON-GPW-300G'],
        quantity: 2,
        unitPrice: '49.99',
        lineTotal: '99.98',
      },
      {
        quoteId: quoteRecords[0].id,
        productId: productMap['MP-BCAA-500G'],
        quantity: 1,
        unitPrice: '34.99',
        lineTotal: '34.99',
      },
      // Second quote items
      {
        quoteId: quoteRecords[1].id,
        productId: productMap['MP-IW-2.5KG'],
        quantity: 2,
        unitPrice: '74.99',
        lineTotal: '149.98',
      },
      {
        quoteId: quoteRecords[1].id,
        productId: productMap['ON-MV-100T'],
        quantity: 1,
        unitPrice: '29.99',
        lineTotal: '29.99',
      },
    ];

    await db.insert(schema.quoteItems).values(quoteItems);
    console.log(`✅ Created ${quoteItems.length} quote items\n`);

    // 8. Create order from approved quote
    console.log('📊 Creating test order...');
    
    const approvedQuote = quoteRecords[1]; // The approved quote
    const order = {
      quoteId: approvedQuote.id,
      userId: approvedUserId,
      status: 'awaiting_eft',
      subtotal: approvedQuote.subtotal,
      shippingCost: approvedQuote.shippingCost,
      discount: approvedQuote.discount,
      totalAmount: approvedQuote.totalAmount,
    };

    await db.insert(schema.orders).values([order]);
    const orderRecords = await db.select().from(schema.orders).where(
      eq(schema.orders.quoteId, approvedQuote.id)
    );
    console.log(`✅ Created test order\n`);

    // 9. Create order items
    console.log('📦 Creating order items...');
    
    const orderItems = quoteItems.filter(qi => qi.quoteId === approvedQuote.id).map(qi => ({
      orderId: orderRecords[0].id,
      productId: qi.productId,
      quantity: qi.quantity,
      unitPrice: qi.unitPrice,
      lineTotal: qi.lineTotal,
    }));

    await db.insert(schema.orderItems).values(orderItems);
    console.log(`✅ Created ${orderItems.length} order items\n`);

    // 10. Create payment record
    console.log('💳 Creating test payment...');
    
    const payment = {
      orderId: orderRecords[0].id,
      status: 'pending',
      amount: orderRecords[0].totalAmount,
      bankName: 'Standard Bank',
      accountHolder: 'Gorilla Gear Nutrition',
      accountNumber: '1234567890',
      branchCode: '051001',
      reference: 'ORD-' + orderRecords[0].id,
    };

    await db.insert(schema.payments).values([payment]);
    console.log(`✅ Created test payment\n`);

    // 11. Create ambassador record
    console.log('🎖️  Creating ambassador record...');
    
    const ambassadorUserId = userMap['ambassador@test.com'];
    const ambassador = {
      userId: ambassadorUserId,
      referralCode: 'ALEX-' + Date.now().toString().slice(-6),
      totalCommissionEarned: '0.00',
      totalCommissionPaid: '0.00',
      status: 'active',
    };

    await db.insert(schema.ambassadors).values([ambassador]);
    const ambassadorRecords = await db.select().from(schema.ambassadors).where(
      eq(schema.ambassadors.userId, ambassadorUserId)
    );
    console.log(`✅ Created ambassador record\n`);

    // 12. Create referral code
    console.log('🔗 Creating referral code...');
    
    const referralCode = {
      ambassadorId: ambassadorRecords[0].id,
      code: 'ALEX' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      status: 'active',
      usageCount: 0,
    };

    await db.insert(schema.referralCodes).values([referralCode]);
    console.log(`✅ Created referral code\n`);

    console.log('\n✨ Test data seed completed successfully!\n');
    console.log('📊 Summary:');
    console.log(`  • Users: ${testUsers.length} (1 pending, 1 approved, 1 ambassador, 1 admin)`);
    console.log(`  • Profiles: ${profiles.length}`);
    console.log(`  • Brands: ${brands.length}`);
    console.log(`  • Categories: ${categories.length}`);
    console.log(`  • Products: ${products.length}`);
    console.log(`  • Quotes: ${quoteRecords.length}`);
    console.log(`  • Orders: ${orderRecords.length}`);
    console.log(`  • Payments: 1`);
    console.log(`  • Ambassadors: 1`);
    console.log(`  • Referral Codes: 1`);

    console.log('\n🔐 Test Credentials:');
    console.log('  Pending Customer: pending@test.com');
    console.log('  Approved Customer: approved@test.com');
    console.log('  Ambassador: ambassador@test.com');
    console.log('  Admin: admin@test.com');

  } catch (error) {
    console.error('❌ Error seeding test data:', error.message);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

seedTestData();
