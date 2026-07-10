import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";
import { notifyOwner } from "./_core/notification";
import { storagePut } from "./storage";
import { extractPaymentFromProof, validatePaymentExtraction } from "./ocr-service";

// Define admin procedure
const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user?.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
  }
  return next({ ctx });
});

// Define ambassador procedure
const ambassadorProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user?.role !== "ambassador") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Ambassador access required" });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // User registration and profile
  user: router({
    register: publicProcedure
      .input(
        z.object({
          firstName: z.string().min(1),
          lastName: z.string().min(1),
          email: z.string().email(),
          phone: z.string().min(1),
          company: z.string().optional(),
          addressLine1: z.string().min(1),
          addressLine2: z.string().optional(),
          city: z.string().min(1),
          province: z.string().min(1),
          postalCode: z.string().min(1),
          ageConfirmed: z.boolean(),
          termsAccepted: z.boolean(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) {
          throw new TRPCError({ code: "UNAUTHORIZED" });
        }

        // Check if user already has a profile
        const existingProfile = await db.getProfileByUserId(ctx.user.id);
        if (existingProfile) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Profile already exists" });
        }

        // Create profile
        await db.createProfile(ctx.user.id, {
          firstName: input.firstName || null,
          lastName: input.lastName || null,
          phone: input.phone || null,
          company: input.company || null,
          addressLine1: input.addressLine1 || null,
          addressLine2: input.addressLine2 || null,
          city: input.city || null,
          province: input.province || null,
          postalCode: input.postalCode || null,
          ageConfirmed: input.ageConfirmed,
          termsAccepted: input.termsAccepted,
        });

        // Update user to customer role with pending status
        await db.updateUserRole(ctx.user.id, "customer");
        await db.updateUserStatus(ctx.user.id, "pending");

        // Notify admin of new registration
        await notifyOwner({
          title: "New Member Registration",
          content: `${input.firstName} ${input.lastName} (${input.email}) has submitted a registration application and is awaiting approval.`,
        });

        return {
          success: true,
          message: "Registration submitted. Awaiting admin approval.",
        };
      }),

    getProfile: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });

      const profile = await db.getProfileByUserId(ctx.user.id);
      return {
        user: ctx.user,
        profile,
      };
    }),

    updateProfile: protectedProcedure
      .input(
        z.object({
          firstName: z.string().optional(),
          lastName: z.string().optional(),
          phone: z.string().optional(),
          company: z.string().optional(),
          addressLine1: z.string().optional(),
          addressLine2: z.string().optional(),
          city: z.string().optional(),
          province: z.string().optional(),
          postalCode: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });

        const profile = await db.getProfileByUserId(ctx.user.id);
        if (!profile) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Profile not found" });
        }

        // TODO: Update profile in database
        return { success: true };
      }),
  }),

  // Admin functions
  admin: router({
    getPendingApprovals: adminProcedure.query(async () => {
      const pendingUsers = await db.getPendingUsers();
      const usersWithProfiles = await Promise.all(
        pendingUsers.map(async (user) => {
          const profile = await db.getProfileByUserId(user.id);
          return { user, profile };
        })
      );
      return usersWithProfiles;
    }),

    approveUser: adminProcedure
      .input(z.object({ userId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        const user = await db.getUserWithProfile(input.userId);
        if (!user) {
          throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
        }

        await db.updateUserStatus(input.userId, "approved");

        // Notify owner of approval
        await notifyOwner({
          title: "Member Approved",
          content: `${user.name} has been approved and can now access the platform.`,
        });

        return { success: true, message: "User approved" };
      }),

    rejectUser: adminProcedure
      .input(z.object({ userId: z.number(), reason: z.string().optional() }))
      .mutation(async ({ input }) => {
        const user = await db.getUserWithProfile(input.userId);
        if (!user) {
          throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
        }

        await db.updateUserStatus(input.userId, "rejected");

        // Notify owner of rejection
        await notifyOwner({
          title: "Member Rejected",
          content: `${user.name} registration has been rejected${input.reason ? `: ${input.reason}` : ""}.`,
        });

        return { success: true, message: "User rejected" };
      }),

    getPendingQuotes: adminProcedure.query(async () => {
      return await db.getPendingQuotes();
    }),

    approveQuote: adminProcedure
      .input(z.object({ quoteId: z.number() }))
      .mutation(async ({ input }) => {
        await db.updateQuoteStatus(input.quoteId, "approved");

        await notifyOwner({
          title: "Quote Approved",
          content: `Quote #${input.quoteId} has been approved and is awaiting payment.`,
        });

        return { success: true, message: "Quote approved" };
      }),

    rejectQuote: adminProcedure
      .input(z.object({ quoteId: z.number(), reason: z.string().optional() }))
      .mutation(async ({ input }) => {
        await db.updateQuoteStatus(input.quoteId, "rejected");

        await notifyOwner({
          title: "Quote Rejected",
          content: `Quote #${input.quoteId} has been rejected${input.reason ? `: ${input.reason}` : ""}.`,
        });

        return { success: true, message: "Quote rejected" };
      }),

    updateOrderStatus: adminProcedure
      .input(z.object({ orderId: z.number(), status: z.string() }))
      .mutation(async ({ input }) => {
        await db.updateOrderStatus(input.orderId, input.status);
        return { success: true, message: "Order status updated" };
      }),
  }),

  // Quote functions
  quote: router({
    create: protectedProcedure
      .input(
        z.object({
          items: z.array(z.object({
            productId: z.number(),
            quantity: z.number(),
            unitPrice: z.number(),
          })),
          referralCode: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });

        // Validate referral code if provided
        if (input.referralCode) {
          const ambassador = await db.getAmbassadorByReferralCode(input.referralCode);
          if (!ambassador) {
            throw new TRPCError({ code: "BAD_REQUEST", message: "Invalid referral code" });
          }
        }

        await db.createQuote({
          userId: ctx.user.id,
          items: input.items,
          referralCode: input.referralCode,
          notes: input.notes,
        });

        return { success: true, message: "Quote submitted" };
      }),

    getMyQuotes: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
      return await db.getQuotesByUserId(ctx.user.id);
    }),

    getAll: adminProcedure.query(async () => {
      return await db.getAllQuotes();
    }),

    updateStatus: adminProcedure
      .input(
        z.object({
          quoteId: z.number(),
          status: z.enum(['pending', 'approved', 'rejected']),
        })
      )
      .mutation(async ({ input }) => {
        await db.updateQuoteStatus(input.quoteId, input.status);
        return { success: true, message: `Quote ${input.status}` };
      }),

    convertToOrder: protectedProcedure
      .input(z.object({ quoteId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });

        try {
          const quote = await db.getQuoteById(input.quoteId);
          if (!quote) {
            throw new TRPCError({ code: "NOT_FOUND", message: "Quote not found" });
          }

          if (quote.status !== "approved") {
            throw new TRPCError({ code: "BAD_REQUEST", message: "Only approved quotes can be converted" });
          }

          if (quote.userId !== ctx.user.id) {
            throw new TRPCError({ code: "FORBIDDEN", message: "Permission denied" });
          }

          const orderId = await db.createOrderFromQuote(input.quoteId, ctx.user.id);
          await db.updateQuoteStatus(input.quoteId, "converted");

          await notifyOwner({
            title: "Quote Converted to Order",
            content: `Quote #${input.quoteId} converted to Order #${orderId}`,
          });

          return { success: true, orderId, message: "Quote converted to order" };
        } catch (error) {
          console.error('Conversion error:', error);
          throw error instanceof TRPCError ? error : new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: error instanceof Error ? error.message : 'Conversion failed' });
        }
      }),
  }),

  // Order functions
  order: router({
    getMyOrders: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
      return await db.getOrdersByUserId(ctx.user.id);
    }),
  }),

  // Ambassador functions
  ambassador: router({
    getProfile: ambassadorProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
      return await db.getAmbassadorByUserId(ctx.user.id);
    }),

    getCommissions: ambassadorProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });

      const ambassador = await db.getAmbassadorByUserId(ctx.user.id);
      if (!ambassador) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Ambassador profile not found" });
      }

      return await db.getCommissionsByAmbassadorId(ambassador.id);
    }),
  }),

  // Commission functions
  commission: router({
    getByAmbassador: ambassadorProcedure.query(async ({ ctx }) => {
      if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });

      const ambassador = await db.getAmbassadorByUserId(ctx.user.id);
      if (!ambassador) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Ambassador profile not found" });
      }

      return await db.getCommissionsByAmbassadorId(ambassador.id);
    }),

    updateStatus: adminProcedure
      .input(z.object({
        commissionId: z.number(),
        status: z.enum(["pending", "approved", "awaiting_payment", "paid", "cancelled"]),
      }))
      .mutation(async ({ input }) => {
        await db.updateCommissionStatus(input.commissionId, input.status);
        return { success: true, message: "Commission status updated" };
      }),
  }),
  quoteAmend: router({
    amendQuote: adminProcedure
      .input(z.object({
        quoteId: z.number(),
        subtotal: z.string().optional(),
        shippingCost: z.string().optional(),
        totalAmount: z.string().optional(),
        adminNotes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.updateQuote(input.quoteId, {
          subtotal: input.subtotal,
          shippingCost: input.shippingCost,
          totalAmount: input.totalAmount,
          adminNotes: input.adminNotes,
        });
        await notifyOwner({
          title: "Quote Amended",
          content: `Quote #${input.quoteId} has been amended with new totals.`,
        });
        return { success: true, message: "Quote amended" };
      }),
  }),
  payment: router({
    confirmPayment: protectedProcedure
      .input(z.object({ 
        orderId: z.number(),
        proofFileBase64: z.string().optional(),
        proofFileName: z.string().optional()
      }))
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        await db.updateOrderPaymentStatus(input.orderId, "paid");
        
        if (input.proofFileBase64 && input.proofFileName) {
          try {
            const base64Data = input.proofFileBase64.split(',')[1] || input.proofFileBase64;
            const buffer = Buffer.from(base64Data, 'base64');
            const fileKey = `payments/order-${input.orderId}/${input.proofFileName}`;
            const { url, key } = await storagePut(fileKey, buffer, 'application/octet-stream');
            const mimeType = input.proofFileName.endsWith('.pdf') ? 'application/pdf' : 'image/*';
            await db.updatePaymentProof(input.orderId, key, url, input.proofFileName, mimeType);
            console.log(`Payment proof stored at: ${url}`);
          } catch (error) {
            console.error('Error storing payment proof:', error);
          }
        }
        
        await notifyOwner({
          title: "Payment Received",
          content: `Payment received for Order #${input.orderId}.`,
        });
        return { success: true, message: "Payment confirmed" };
      }),
    getPendingProofs: adminProcedure
      .query(async () => {
        return await db.getPendingPaymentProofs();
      }),
    getVerifiedProofs: adminProcedure
      .query(async () => {
        return await db.getPaymentProofsByStatus(true);
      }),
    verifyProof: adminProcedure
      .input(z.object({ orderId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        await db.verifyPaymentProof(input.orderId, ctx.user.id);
        await notifyOwner({
          title: "Payment Verified",
          content: `Payment proof for Order #${input.orderId} has been verified.`,
        });
        return { success: true, message: "Payment proof verified" };
      }),
    extractPaymentDetails: adminProcedure
      .input(z.object({ orderId: z.number() }))
      .mutation(async ({ input }) => {
        try {
          const paymentData = await db.getPaymentWithExtraction(input.orderId);
          if (!paymentData?.payment?.proofFileUrl) {
            throw new TRPCError({ code: "NOT_FOUND", message: "No payment proof found" });
          }

          const mimeType = paymentData.payment.proofMimeType || 'image/jpeg';
          const extraction = await extractPaymentFromProof(paymentData.payment.proofFileUrl, mimeType);

          const validation = validatePaymentExtraction(
            extraction.amount,
            extraction.date,
            paymentData.payment.amount?.toString() || '0',
            paymentData.order?.createdAt?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0]
          );

          await db.updatePaymentExtraction(
            input.orderId,
            extraction.amount,
            extraction.date,
            extraction.confidence,
            validation.validationStatus === 'match' ? 'success' : 'manual_review',
            `Confidence: ${(extraction.confidence * 100).toFixed(0)}% | ${validation.validationNotes}`
          );

          await notifyOwner({
            title: "Payment OCR Extraction Complete",
            content: `Order #${input.orderId}: Extracted R${extraction.amount} on ${extraction.date} (Confidence: ${(extraction.confidence * 100).toFixed(0)}%) | Status: ${validation.validationStatus}`,
          });

          return {
            success: true,
            extraction,
            validation,
          };
        } catch (error) {
          console.error('OCR extraction error:', error);
          await db.updatePaymentExtraction(
            input.orderId,
            null,
            null,
            0,
            'failed',
            error instanceof Error ? error.message : 'Unknown error'
          );
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: error instanceof Error ? error.message : 'OCR extraction failed' });
        }
      }),
    getPendingExtractions: adminProcedure
      .query(async () => {
        return await db.getPaymentsPendingExtraction();
      }),
    getExtractionHistory: adminProcedure
      .input(z.object({ status: z.enum(["success", "manual_review", "failed"]) }))
      .query(async ({ input }) => {
        return await db.getPaymentExtractionsByStatus(input.status);
      }),
    getAllExtractions: adminProcedure
      .query(async () => {
        const success = await db.getPaymentExtractionsByStatus("success");
        const manual = await db.getPaymentExtractionsByStatus("manual_review");
        const failed = await db.getPaymentExtractionsByStatus("failed");
        return { success, manual_review: manual, failed };
      }),
    correctOCRExtraction: adminProcedure
      .input(z.object({
        orderId: z.number(),
        correctedAmount: z.number(),
        correctedDate: z.string(),
        correctionNotes: z.string().optional()
      }))
      .mutation(async ({ input, ctx }) => {
        if (!ctx.user) throw new TRPCError({ code: "UNAUTHORIZED" });
        
        try {
          const paymentData = await db.getPaymentWithExtraction(input.orderId);
          if (!paymentData?.payment) {
            throw new TRPCError({ code: "NOT_FOUND", message: "Payment not found" });
          }

          await db.updatePaymentExtraction(
            input.orderId,
            input.correctedAmount.toString(),
            input.correctedDate,
            1.0,
            'success',
            `Manually corrected by admin ${ctx.user.id}: ${input.correctionNotes || 'No notes'}`
          );

          await notifyOwner({
            title: "OCR Extraction Corrected",
            content: `Order #${input.orderId}: Corrected amount to R${input.correctedAmount} on ${input.correctedDate}. Notes: ${input.correctionNotes || 'None'}`,
          });

          return { success: true, message: "OCR extraction corrected successfully" };
        } catch (error) {
          console.error('OCR correction error:', error);
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: error instanceof Error ? error.message : 'Correction failed' });
        }
      }),
  }),
  ambassadorMgmt: router({
    promoteToAmbassador: adminProcedure
      .input(z.object({
        userId: z.number(),
        referralCode: z.string().min(3),
      }))
      .mutation(async ({ input }) => {
        const existingAmbassador = await db.getAmbassadorByUserId(input.userId);
        if (existingAmbassador) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "User is already an ambassador" });
        }
        await db.promoteToAmbassador(input.userId, input.referralCode);
        await notifyOwner({
          title: "Ambassador Promoted",
          content: `User #${input.userId} has been promoted to ambassador with code: ${input.referralCode}`,
        });
        return { success: true, message: "User promoted to ambassador" };
      }),
  }),
  shipping: router({
    assignCourier: adminProcedure
      .input(z.object({
        orderId: z.number(),
        courierName: z.string(),
        trackingNumber: z.string(),
      }))
      .mutation(async ({ input }) => {
        await db.updateOrderShipping(input.orderId, input.courierName, input.trackingNumber);
        await notifyOwner({
          title: "Shipment Assigned",
          content: `Order #${input.orderId} assigned to ${input.courierName} with tracking #${input.trackingNumber}`,
        });
        return { success: true, message: "Courier assigned" };
      }),
  }),
  orderMgmt: router({
    cancelOrder: adminProcedure
      .input(z.object({ orderId: z.number() }))
      .mutation(async ({ input }) => {
        await db.updateOrderStatus(input.orderId, "cancelled");
        await db.cancelCommissionOnOrderCancellation(input.orderId);
        await notifyOwner({
          title: "Order Cancelled",
          content: `Order #${input.orderId} has been cancelled and all commissions reversed.`,
        });
        return { success: true, message: "Order cancelled and commissions reversed" };
      }),  }),
  catalogue: router({
    getCategories: publicProcedure.query(async () => {
      return await db.getAllCategories();
    }),
    getBrands: publicProcedure.query(async () => {
      return await db.getAllBrands();
    }),
    getProducts: publicProcedure
      .input(z.object({
        search: z.string().optional(),
        categoryId: z.number().optional(),
        brandId: z.number().optional(),
        limit: z.number().optional(),
        offset: z.number().optional(),
      }))
      .query(async ({ input }) => {
        return await db.getProducts(input);
      }),
    getProductById: publicProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ input }) => {
        const product = await db.getProductById(input.productId);
        if (!product) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Product not found" });
        }
        const images = await db.getProductImages(input.productId);
        return { ...product, images };
      }),
  }),

  product: router({
    update: adminProcedure
      .input(z.object({
        productId: z.number(),
        name: z.string().optional(),
        price: z.number().optional(),
        stockQuantity: z.number().optional(),
        description: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const updates: any = {};
        if (input.name) updates.name = input.name;
        if (input.price !== undefined) updates.price = input.price.toString();
        if (input.stockQuantity !== undefined) updates.stockQuantity = input.stockQuantity;
        if (input.description) updates.description = input.description;
        
        await db.updateProduct(input.productId, updates);
        await notifyOwner({
          title: "Product Updated",
          content: `Product #${input.productId} has been updated.`,
        });
        return { success: true, message: "Product updated" };
      }),

    delete: adminProcedure
      .input(z.object({ productId: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteProduct(input.productId);
        await notifyOwner({
          title: "Product Deleted",
          content: `Product #${input.productId} has been deleted.`,
        });
        return { success: true, message: "Product deleted" };
      }),

    uploadImage: adminProcedure
      .input(z.object({
        productId: z.number(),
        imageUrl: z.string(),
        altText: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        await db.addProductImage(input.productId, input.imageUrl, input.altText);
        return { success: true, message: "Image uploaded" };
      }),

    deleteImage: adminProcedure
      .input(z.object({ imageId: z.number() }))
      .mutation(async ({ input }) => {
        await db.deleteProductImage(input.imageId);
        return { success: true, message: "Image deleted" };
      }),

    getProductImages: publicProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ input }) => {
        return await db.getProductImages(input.productId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
