import { describe, it, expect, beforeEach, vi } from "vitest";
import { aiToolsRouter } from "./aiTools";
import { TRPCError } from "@trpc/server";
import type { TrpcContext } from "../_core/context";

// Mock the database functions
vi.mock("../db", () => ({
  getUserCreditsBalance: vi.fn(),
  deductUserCredits: vi.fn(),
  logCreditTransaction: vi.fn(),
  logToolUsage: vi.fn(),
}));

// Mock the LLM function
vi.mock("../_core/llm", () => ({
  invokeLLM: vi.fn(),
}));

import { getUserCreditsBalance, deductUserCredits, logCreditTransaction, logToolUsage } from "../db";
import { invokeLLM } from "../_core/llm";

const mockGetUserCreditsBalance = getUserCreditsBalance as any;
const mockDeductUserCredits = deductUserCredits as any;
const mockLogCreditTransaction = logCreditTransaction as any;
const mockLogToolUsage = logToolUsage as any;
const mockInvokeLLM = invokeLLM as any;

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

describe("aiToolsRouter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("generateReadme", () => {
    it("should generate README successfully with sufficient credits", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(100);
      mockInvokeLLM.mockResolvedValue({
        choices: [
          {
            message: {
              content: "# My Project\n\nThis is a test README.",
            },
          },
        ],
      });

      const result = await caller.generateReadme({
        projectName: "Test Project",
        description: "A test project",
      });

      expect(result.success).toBe(true);
      expect(result.content).toContain("My Project");
      expect(result.creditsUsed).toBe(10);
      expect(result.newBalance).toBe(90);
      expect(mockDeductUserCredits).toHaveBeenCalledWith(1, 10);
    });

    it("should throw error when insufficient credits", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(5);

      await expect(
        caller.generateReadme({
          projectName: "Test Project",
          description: "A test project",
        })
      ).rejects.toThrow(TRPCError);
    });

    it("should log credit transaction after generation", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(100);
      mockInvokeLLM.mockResolvedValue({
        choices: [
          {
            message: {
              content: "# Test",
            },
          },
        ],
      });

      await caller.generateReadme({
        projectName: "Test Project",
        description: "A test project",
      });

      expect(mockLogCreditTransaction).toHaveBeenCalledWith(
        1,
        "readme_generator",
        10,
        100,
        90,
        "usage"
      );
    });
  });

  describe("generateResume", () => {
    it("should generate resume successfully with sufficient credits", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(100);
      mockInvokeLLM.mockResolvedValue({
        choices: [
          {
            message: {
              content: "John Doe\n\nSoftware Engineer",
            },
          },
        ],
      });

      const result = await caller.generateResume({
        fullName: "John Doe",
        email: "john@example.com",
        summary: "Experienced software engineer",
        experience: "5 years at Tech Corp",
        education: "BS Computer Science",
        skills: "JavaScript, Python, React",
      });

      expect(result.success).toBe(true);
      expect(result.creditsUsed).toBe(20);
      expect(result.newBalance).toBe(80);
    });

    it("should throw error when insufficient credits for resume", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(15);

      await expect(
        caller.generateResume({
          fullName: "John Doe",
          email: "john@example.com",
          summary: "Experienced software engineer",
          experience: "5 years at Tech Corp",
          education: "BS Computer Science",
          skills: "JavaScript, Python, React",
        })
      ).rejects.toThrow(TRPCError);
    });
  });

  describe("generateBirthdayMessage", () => {
    it("should generate birthday message successfully", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(100);
      mockInvokeLLM.mockResolvedValue({
        choices: [
          {
            message: {
              content: "Happy Birthday Sarah! Wishing you a wonderful day.",
            },
          },
        ],
      });

      const result = await caller.generateBirthdayMessage({
        recipientName: "Sarah",
        tone: "heartfelt",
      });

      expect(result.success).toBe(true);
      expect(result.creditsUsed).toBe(5);
      expect(result.newBalance).toBe(95);
    });

    it("should support different message tones", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(100);
      mockInvokeLLM.mockResolvedValue({
        choices: [
          {
            message: {
              content: "Happy Birthday!",
            },
          },
        ],
      });

      const tones = ["formal", "casual", "funny", "heartfelt"] as const;

      for (const tone of tones) {
        const result = await caller.generateBirthdayMessage({
          recipientName: "Test",
          tone,
        });
        expect(result.success).toBe(true);
      }
    });

    it("should throw error when insufficient credits for birthday message", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(2);

      await expect(
        caller.generateBirthdayMessage({
          recipientName: "Sarah",
        })
      ).rejects.toThrow(TRPCError);
    });
  });

  describe("credit system", () => {
    it("should deduct correct credits for each tool", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(1000);
      mockInvokeLLM.mockResolvedValue({
        choices: [
          {
            message: {
              content: "Generated content",
            },
          },
        ],
      });

      // README: 10 credits
      await caller.generateReadme({
        projectName: "Test",
        description: "Test",
      });
      expect(mockDeductUserCredits).toHaveBeenCalledWith(1, 10);

      // Resume: 20 credits
      await caller.generateResume({
        fullName: "Test",
        email: "test@example.com",
        summary: "Test",
        experience: "Test",
        education: "Test",
        skills: "Test",
      });
      expect(mockDeductUserCredits).toHaveBeenCalledWith(1, 20);

      // Birthday: 5 credits
      await caller.generateBirthdayMessage({
        recipientName: "Test",
      });
      expect(mockDeductUserCredits).toHaveBeenCalledWith(1, 5);
    });

    it("should log tool usage after successful generation", async () => {
      const ctx = createMockContext();
      const caller = aiToolsRouter.createCaller(ctx);

      mockGetUserCreditsBalance.mockResolvedValue(100);
      mockInvokeLLM.mockResolvedValue({
        choices: [
          {
            message: {
              content: "Generated content",
            },
          },
        ],
      });

      await caller.generateReadme({
        projectName: "Test Project",
        description: "Test Description",
      });

      expect(mockLogToolUsage).toHaveBeenCalled();
      const callArgs = mockLogToolUsage.mock.calls[0];
      expect(callArgs[0]).toBe(1); // userId
      expect(callArgs[1]).toBe("readme_generator"); // toolName
      expect(callArgs[4]).toBe(10); // creditsUsed
    });
  });
});
