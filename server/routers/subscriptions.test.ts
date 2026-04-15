import { describe, it, expect, beforeEach, vi } from "vitest";
import { subscriptionsRouter } from "./subscriptions";
import type { TrpcContext } from "../_core/context";

vi.mock("../db", () => ({
  getUserSubscription: vi.fn(),
  getUserCreditsBalance: vi.fn(),
  getCreditTransactionHistory: vi.fn(),
  getToolUsageHistory: vi.fn(),
}));

import { getUserSubscription, getUserCreditsBalance, getCreditTransactionHistory, getToolUsageHistory } from "../db";

const mockGetUserSubscription = getUserSubscription as any;
const mockGetUserCreditsBalance = getUserCreditsBalance as any;
const mockGetCreditTransactionHistory = getCreditTransactionHistory as any;
const mockGetToolUsageHistory = getToolUsageHistory as any;

function createMockContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as any,
    res: {} as any,
  };
}

describe("subscriptionsRouter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getCurrent", () => {
    it("should return free tier when no subscription exists", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      mockGetUserSubscription.mockResolvedValue(null);
      mockGetUserCreditsBalance.mockResolvedValue(100);

      const result = await caller.getCurrent();

      expect(result.tier).toBe("free");
      expect(result.creditsBalance).toBe(100);
      expect(result.monthlyCredits).toBe(100);
      expect(result.status).toBe("active");
    });

    it("should return subscription data when subscription exists", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      const mockSubscription = {
        id: 1,
        userId: 1,
        tier: "pro",
        monthlyCredits: 500,
        status: "active",
        startDate: new Date("2026-01-01"),
        renewalDate: new Date("2026-05-01"),
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockGetUserSubscription.mockResolvedValue(mockSubscription);
      mockGetUserCreditsBalance.mockResolvedValue(450);

      const result = await caller.getCurrent();

      expect(result.tier).toBe("pro");
      expect(result.creditsBalance).toBe(450);
      expect(result.monthlyCredits).toBe(500);
      expect(result.status).toBe("active");
      expect(result.renewalDate).toEqual(mockSubscription.renewalDate);
    });

    it("should handle enterprise tier", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      const mockSubscription = {
        id: 1,
        userId: 1,
        tier: "enterprise",
        monthlyCredits: 999999,
        status: "active",
        startDate: new Date(),
        renewalDate: null,
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockGetUserSubscription.mockResolvedValue(mockSubscription);
      mockGetUserCreditsBalance.mockResolvedValue(999999);

      const result = await caller.getCurrent();

      expect(result.tier).toBe("enterprise");
      expect(result.monthlyCredits).toBe(999999);
    });
  });

  describe("getTransactionHistory", () => {
    it("should return transaction history", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      const mockTransactions = [
        {
          id: 1,
          userId: 1,
          toolType: "readme_generator",
          creditsUsed: 10,
          balanceBefore: 100,
          balanceAfter: 90,
          transactionType: "usage",
          createdAt: new Date(),
        },
        {
          id: 2,
          userId: 1,
          toolType: "purchase",
          creditsUsed: -100,
          balanceBefore: 90,
          balanceAfter: 190,
          transactionType: "purchase",
          createdAt: new Date(),
        },
      ];

      mockGetCreditTransactionHistory.mockResolvedValue(mockTransactions);

      const result = await caller.getTransactionHistory({ limit: 20 });

      expect(result.transactions).toHaveLength(2);
      expect(result.total).toBe(2);
      expect(result.transactions[0].toolType).toBe("readme_generator");
      expect(result.transactions[1].toolType).toBe("purchase");
    });

    it("should return empty array when no transactions", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      mockGetCreditTransactionHistory.mockResolvedValue([]);

      const result = await caller.getTransactionHistory({ limit: 20 });

      expect(result.transactions).toHaveLength(0);
      expect(result.total).toBe(0);
    });

    it("should respect limit parameter", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      mockGetCreditTransactionHistory.mockResolvedValue([]);

      await caller.getTransactionHistory({ limit: 50 });

      expect(mockGetCreditTransactionHistory).toHaveBeenCalledWith(1, 50);
    });
  });

  describe("getToolUsageHistory", () => {
    it("should return tool usage history", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      const mockUsage = [
        {
          id: 1,
          userId: 1,
          toolType: "readme_generator",
          inputData: { projectName: "Test" },
          outputData: { readme: "# Test" },
          creditsUsed: 10,
          completedAt: new Date(),
          createdAt: new Date(),
        },
      ];

      mockGetToolUsageHistory.mockResolvedValue(mockUsage);

      const result = await caller.getToolUsageHistory({ limit: 20 });

      expect(result.usage).toHaveLength(1);
      expect(result.total).toBe(1);
      expect(result.usage[0].toolType).toBe("readme_generator");
    });

    it("should return empty array when no usage", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      mockGetToolUsageHistory.mockResolvedValue([]);

      const result = await caller.getToolUsageHistory({ limit: 20 });

      expect(result.usage).toHaveLength(0);
      expect(result.total).toBe(0);
    });

    it("should respect limit parameter", async () => {
      const ctx = createMockContext();
      const caller = subscriptionsRouter.createCaller(ctx);

      mockGetToolUsageHistory.mockResolvedValue([]);

      await caller.getToolUsageHistory({ limit: 100 });

      expect(mockGetToolUsageHistory).toHaveBeenCalledWith(1, 100);
    });
  });
});
