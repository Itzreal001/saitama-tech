import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { invokeLLM } from "../_core/llm";
import { TRPCError } from "@trpc/server";
import { getUserCreditsBalance, deductUserCredits, logCreditTransaction, logToolUsage } from "../db";

// Credit costs for each tool
const TOOL_CREDITS = {
  readme_generator: { free: 10, pro: 5, enterprise: 2 },
  resume_builder: { free: 20, pro: 10, enterprise: 5 },
  birthday_message: { free: 5, pro: 2, enterprise: 1 },
} as const;

export const aiToolsRouter = router({
  generateReadme: protectedProcedure
    .input(
      z.object({
        projectName: z.string().min(1),
        description: z.string().min(1),
        features: z.string().optional(),
        installation: z.string().optional(),
        usage: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const creditCost = TOOL_CREDITS.readme_generator.free;

      const balance = await getUserCreditsBalance(userId);
      if (balance < creditCost) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: `Insufficient credits. You have ${balance}, but this tool costs ${creditCost} credits.`,
        });
      }

      const prompt = `Generate a professional README.md file for a GitHub repository with the following details:

Project Name: ${input.projectName}
Description: ${input.description}
${input.features ? `Key Features: ${input.features}` : ""}
${input.installation ? `Installation Instructions: ${input.installation}` : ""}
${input.usage ? `Usage Examples: ${input.usage}` : ""}

Create a well-structured, comprehensive README that includes sections for description, features, installation, usage, and contributing guidelines. Use proper markdown formatting.`;

      try {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are an expert technical writer specializing in creating clear, professional README files for GitHub repositories.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
        });

        const generatedContent = response.choices[0]?.message?.content || "";

        const newBalance = balance - creditCost;
        await deductUserCredits(userId, creditCost);
        await logCreditTransaction(
          userId,
          "readme_generator",
          creditCost,
          balance,
          newBalance,
          "usage"
        );
        await logToolUsage(userId, "readme_generator", input, { content: generatedContent }, creditCost);

        return {
          success: true,
          content: generatedContent,
          creditsUsed: creditCost,
          newBalance,
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate README. Please try again.",
        });
      }
    }),

  generateResume: protectedProcedure
    .input(
      z.object({
        fullName: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        summary: z.string().min(1),
        experience: z.string().min(1),
        education: z.string().min(1),
        skills: z.string().min(1),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const creditCost = TOOL_CREDITS.resume_builder.free;

      const balance = await getUserCreditsBalance(userId);
      if (balance < creditCost) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: `Insufficient credits. You have ${balance}, but this tool costs ${creditCost} credits.`,
        });
      }

      const prompt = `Create a professional resume for the following person:

Name: ${input.fullName}
Email: ${input.email}
${input.phone ? `Phone: ${input.phone}` : ""}

Professional Summary:
${input.summary}

Experience:
${input.experience}

Education:
${input.education}

Skills:
${input.skills}

Format this as a well-structured, ATS-friendly resume with clear sections and professional formatting.`;

      try {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are an expert resume writer who creates compelling, ATS-friendly resumes that highlight achievements and skills effectively.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
        });

        const generatedContent = response.choices[0]?.message?.content || "";

        const newBalance = balance - creditCost;
        await deductUserCredits(userId, creditCost);
        await logCreditTransaction(
          userId,
          "resume_builder",
          creditCost,
          balance,
          newBalance,
          "usage"
        );
        await logToolUsage(userId, "resume_builder", input, { content: generatedContent }, creditCost);

        return {
          success: true,
          content: generatedContent,
          creditsUsed: creditCost,
          newBalance,
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate resume. Please try again.",
        });
      }
    }),

  generateBirthdayMessage: protectedProcedure
    .input(
      z.object({
        recipientName: z.string().min(1),
        age: z.number().int().positive().optional(),
        relationship: z.string().optional(),
        personalDetails: z.string().optional(),
        tone: z.enum(["formal", "casual", "funny", "heartfelt"]).default("heartfelt"),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const creditCost = TOOL_CREDITS.birthday_message.free;

      const balance = await getUserCreditsBalance(userId);
      if (balance < creditCost) {
        throw new TRPCError({
          code: "FORBIDDEN",
          message: `Insufficient credits. You have ${balance}, but this tool costs ${creditCost} credits.`,
        });
      }

      const prompt = `Create a personalized birthday message for:

Name: ${input.recipientName}
${input.age ? `Age: ${input.age}` : ""}
${input.relationship ? `Relationship: ${input.relationship}` : ""}
${input.personalDetails ? `Personal Details: ${input.personalDetails}` : ""}
Tone: ${input.tone}

Write a warm, genuine birthday message that feels personal and thoughtful. Keep it concise but meaningful.`;

      try {
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a creative writer who specializes in crafting personalized, heartfelt birthday messages that make people feel special.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
        });

        const generatedContent = response.choices[0]?.message?.content || "";

        const newBalance = balance - creditCost;
        await deductUserCredits(userId, creditCost);
        await logCreditTransaction(
          userId,
          "birthday_message",
          creditCost,
          balance,
          newBalance,
          "usage"
        );
        await logToolUsage(userId, "birthday_message", input, { content: generatedContent }, creditCost);

        return {
          success: true,
          content: generatedContent,
          creditsUsed: creditCost,
          newBalance,
        };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to generate birthday message. Please try again.",
        });
      }
    }),
});
