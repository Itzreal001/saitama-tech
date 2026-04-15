import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, subscriptions, creditTransactions, toolUsageHistory } from "../drizzle/schema";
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
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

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

export async function getUserCreditsBalance(userId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const user = await db.select({ creditsBalance: users.creditsBalance }).from(users).where(eq(users.id, userId)).limit(1);
  return user.length > 0 ? user[0].creditsBalance : 0;
}

export async function deductUserCredits(userId: number, creditsToDeduct: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  
  const currentBalance = await getUserCreditsBalance(userId);
  if (currentBalance < creditsToDeduct) return false;
  
  const newBalance = currentBalance - creditsToDeduct;
  await db.update(users).set({ creditsBalance: newBalance }).where(eq(users.id, userId));
  return true;
}

export async function addUserCredits(userId: number, creditsToAdd: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  
  const currentBalance = await getUserCreditsBalance(userId);
  const newBalance = currentBalance + creditsToAdd;
  await db.update(users).set({ creditsBalance: newBalance }).where(eq(users.id, userId));
}

export async function logCreditTransaction(
  userId: number,
  toolType: string,
  creditsUsed: number,
  balanceBefore: number,
  balanceAfter: number,
  transactionType: string
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(creditTransactions).values({
    userId,
    toolType: toolType as any,
    creditsUsed,
    balanceBefore,
    balanceAfter,
    transactionType: transactionType as any,
  });
}

export async function logToolUsage(
  userId: number,
  toolType: string,
  inputData: any,
  outputData: any,
  creditsUsed: number
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(toolUsageHistory).values({
    userId,
    toolType: toolType as any,
    inputData,
    outputData,
    creditsUsed,
  });
}

export async function getUserSubscription(userId: number) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(subscriptions).where(eq(subscriptions.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function updateUserSubscriptionTier(userId: number, tier: string): Promise<void> {
  const db = await getDb();
  if (!db) return;
  
  await db.update(users).set({ subscriptionTier: tier as any }).where(eq(users.id, userId));
}

export async function getToolUsageHistory(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(toolUsageHistory).where(eq(toolUsageHistory.userId, userId)).orderBy(desc(toolUsageHistory.completedAt)).limit(limit);
}

export async function getCreditTransactionHistory(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];
  
  return await db.select().from(creditTransactions).where(eq(creditTransactions.userId, userId)).orderBy(desc(creditTransactions.createdAt)).limit(limit);
}

// TODO: add feature queries here as your schema grows.
