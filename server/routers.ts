import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { TRPCError } from "@trpc/server";

// Define admin procedure
const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user?.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Admin access required" });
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

        // TODO: Send approval email notification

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

        // TODO: Send rejection email notification

        return { success: true, message: "User rejected" };
      }),
  }),
});

export type AppRouter = typeof appRouter;
