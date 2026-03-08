import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.progress.list.path, async (req, res) => {
    const { userId } = req.params;
    const progress = await storage.getUserProgress(userId);
    res.json(progress);
  });

  app.post(api.progress.create.path, async (req, res) => {
    try {
      const input = api.progress.create.input.parse(req.body);
      const progress = await storage.createProgress(input);
      res.status(201).json(progress);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
