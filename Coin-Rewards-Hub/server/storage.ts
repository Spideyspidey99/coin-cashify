import { db } from "./db";
import {
  tasks,
  userTasks,
  withdrawals,
  users,
  type Task,
  type UserTask,
  type Withdrawal,
  type InsertUserTask,
  type InsertWithdrawal
} from "@shared/schema";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getAds(): Promise<Task[]>;
  getTasks(): Promise<Task[]>;
  completeTask(userId: string, taskId: number): Promise<{ success: boolean; coinsEarned: number }>;
  getWithdrawals(userId: string): Promise<Withdrawal[]>;
  createWithdrawal(userId: string, amount: number): Promise<Withdrawal>;
}

export class DatabaseStorage implements IStorage {
  async getAds(): Promise<Task[]> {
    return await db.select().from(tasks).where(and(eq(tasks.type, 'ad'), eq(tasks.active, true)));
  }

  async getTasks(): Promise<Task[]> {
    return await db.select().from(tasks).where(and(eq(tasks.active, true)));
  }

  async completeTask(userId: string, taskId: number): Promise<{ success: boolean; coinsEarned: number }> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, taskId));
    if (!task) throw new Error("Task not found");

    const [existing] = await db.select().from(userTasks).where(and(eq(userTasks.userId, userId), eq(userTasks.taskId, taskId)));
    if (existing && existing.status === 'completed') {
      throw new Error("Task already completed");
    }

    await db.insert(userTasks).values({
      userId,
      taskId,
      status: 'completed',
      completedAt: new Date(),
    });

    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (user) {
      await db.update(users).set({ coins: user.coins + task.rewardCoins }).where(eq(users.id, userId));
    }

    return { success: true, coinsEarned: task.rewardCoins };
  }

  async getWithdrawals(userId: string): Promise<Withdrawal[]> {
    return await db.select().from(withdrawals).where(eq(withdrawals.userId, userId));
  }

  async createWithdrawal(userId: string, amount: number): Promise<Withdrawal> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user || user.coins < amount) {
      throw new Error("Insufficient coins");
    }

    await db.update(users).set({ coins: user.coins - amount }).where(eq(users.id, userId));

    const [withdrawal] = await db.insert(withdrawals).values({
      userId,
      amount,
      status: 'pending',
    }).returning();

    return withdrawal;
  }
}

export const storage = new DatabaseStorage();
