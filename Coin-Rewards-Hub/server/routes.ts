import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { tasks, users } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup auth
  await setupAuth(app);
  registerAuthRoutes(app);

  app.get(api.profile.get.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      
      if (!user) return res.status(401).json({ message: "Unauthorized" });

      const referrals = await db.select().from(users).where(eq(users.referredBy, user.referralCode!));

      res.status(200).json({
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        profileImageUrl: user.profileImageUrl,
        coins: user.coins,
        referralCode: user.referralCode,
        referredBy: user.referredBy,
        totalReferrals: referrals.length,
      });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.ads.list.path, isAuthenticated, async (req, res) => {
    const allAds = await storage.getAds();
    res.status(200).json(allAds);
  });

  app.get(api.tasks.list.path, isAuthenticated, async (req, res) => {
    const allTasks = await storage.getTasks();
    const nonAds = allTasks.filter(t => t.type !== 'ad');
    res.status(200).json(nonAds);
  });

  app.post(api.tasks.complete.path, isAuthenticated, async (req: any, res) => {
    try {
      const taskId = parseInt(req.params.id);
      const userId = req.user.claims.sub;
      const result = await storage.completeTask(userId, taskId);
      res.status(200).json({ success: true, message: "Task completed", coinsEarned: result.coinsEarned });
    } catch (error: any) {
      if (error.message === "Task not found") {
        return res.status(404).json({ message: error.message });
      }
      res.status(400).json({ message: error.message });
    }
  });

  app.get(api.withdrawals.list.path, isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const items = await storage.getWithdrawals(userId);
    res.status(200).json(items);
  });

  app.post(api.withdrawals.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.withdrawals.create.input.parse(req.body);
      const withdrawal = await storage.createWithdrawal(userId, input.amount);
      res.status(201).json(withdrawal);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          message: error.errors[0].message,
          field: error.errors[0].path.join('.'),
        });
      }
      res.status(400).json({ message: error.message });
    }
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingAds = await storage.getAds();
  if (existingAds.length === 0) {
    await db.insert(tasks).values([
      { title: "Watch Video Ad 1", description: "Watch a short 15s video", rewardCoins: 10, type: "ad", active: true },
      { title: "Watch Video Ad 2", description: "Watch an interactive 30s ad", rewardCoins: 20, type: "ad", active: true },
      { title: "Watch App Trailer", description: "Watch a trailer for a new game", rewardCoins: 15, type: "ad", active: true },
      { title: "Download Candy Crush", description: "Download and play to level 10", rewardCoins: 500, type: "game", active: true },
      { title: "Install Uber", description: "Install the app and sign up", rewardCoins: 300, type: "app", active: true },
    ]);
  }
}
