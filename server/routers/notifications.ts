import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { notifyOwner } from "../_core/notification";
import { TRPCError } from "@trpc/server";

export const notificationsRouter = router({
  /**
   * Notify owner of new user signup
   * Called automatically on first login
   */
  notifySignup: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      const user = ctx.user;
      const message = `New user signed up!\n\nName: ${user.name || "Unknown"}\nEmail: ${user.email || "No email"}\nJoined: ${new Date().toLocaleString()}`;

      const success = await notifyOwner({
        title: "New SaitamaTech User Signup",
        content: message,
      });

      return {
        success,
        message: success ? "Notification sent" : "Failed to send notification",
      };
    } catch (error) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to send notification",
      });
    }
  }),

  /**
   * Notify owner of subscription upgrade
   */
  notifyUpgrade: protectedProcedure
    .input(
      z.object({
        fromPlan: z.string(),
        toPlan: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const user = ctx.user;
        const message = `User upgraded their subscription!\n\nUser: ${user.name || user.email || "Unknown"}\nFrom: ${input.fromPlan}\nTo: ${input.toPlan}\nUpgraded: ${new Date().toLocaleString()}`;

        const success = await notifyOwner({
          title: "SaitamaTech Subscription Upgrade",
          content: message,
        });

        return {
          success,
          message: success ? "Notification sent" : "Failed to send notification",
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to send notification",
        });
      }
    }),
});
