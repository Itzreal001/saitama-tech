import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { getUserSubscription, getUserCreditsBalance, getCreditTransactionHistory, getToolUsageHistory } from "../db";
import { TRPCError } from "@trpc/server";

export const subscriptionsRouter = router({
  getCurrent: protectedProcedure.query(async ({ ctx }) => {
    try {
      const subscription = await getUserSubscription(ctx.user.id);
      const creditsBalance = await getUserCreditsBalance(ctx.user.id);

      const tier = subscription?.tier || "free";
      const monthlyCredits = subscription?.monthlyCredits || 100;
      const status = subscription?.status || "active";

      return {
        tier,
        creditsBalance: creditsBalance || 0,
        monthlyCredits,
        status,
        startDate: subscription?.startDate || new Date(),
        renewalDate: subscription?.renewalDate,
      };
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch subscription",
      });
    }
  }),

  getTransactionHistory: protectedProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(20) }))
    .query(async ({ ctx, input }) => {
      try {
        const transactions = await getCreditTransactionHistory(ctx.user.id, input.limit);
        return {
          transactions: transactions || [],
          total: transactions?.length || 0,
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch transaction history",
        });
      }
    }),

  getToolUsageHistory: protectedProcedure
    .input(z.object({ limit: z.number().min(1).max(100).default(20) }))
    .query(async ({ ctx, input }) => {
      try {
        const usage = await getToolUsageHistory(ctx.user.id, input.limit);
        return {
          usage: usage || [],
          total: usage?.length || 0,
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch tool usage history",
        });
      }
    }),
});
