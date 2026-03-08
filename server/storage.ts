import { db } from "./db";
import { userProgress, type UserProgress, type InsertProgress } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUserProgress(userId: string): Promise<UserProgress[]>;
  createProgress(progress: InsertProgress): Promise<UserProgress>;
}

export class DatabaseStorage implements IStorage {
  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await db.select().from(userProgress).where(eq(userProgress.userId, userId));
  }

  async createProgress(progress: InsertProgress): Promise<UserProgress> {
    const [newProgress] = await db.insert(userProgress).values(progress).returning();
    return newProgress;
  }
}

export const storage = new DatabaseStorage();
