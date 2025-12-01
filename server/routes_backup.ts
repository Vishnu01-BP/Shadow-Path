import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { generateTherapeuticPrompt, generateSimpleShadowPrompt, generateShadowWorkAnalysis } from "./openai";
import { getDailyReflection } from "./dailyReflection";
import { insertJournalEntrySchema, insertUserSettingsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });



  // Journal entry routes
  app.post('/api/journal', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const entryData = insertJournalEntrySchema.parse({
        ...req.body,
        userId
      });

      const entry = await storage.createJournalEntry(entryData);
      res.json(entry);
    } catch (error) {
      console.error("Journal entry creation error:", error);
      res.status(500).json({ message: "Failed to create journal entry" });
    }
  });

  app.post('/api/journal-entries', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const entryData = insertJournalEntrySchema.parse({
        ...req.body,
        userId
      });

      const entry = await storage.createJournalEntry(entryData);
      res.json(entry);
    } catch (error) {
      console.error("Journal entry creation error:", error);
      res.status(500).json({ message: "Failed to create journal entry" });
    }
  });

  app.get('/api/journal-entries', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { page = 1, limit = 10 } = req.query;
      
      const entries = await storage.getJournalEntries(userId, {
        page: parseInt(page as string),
        limit: parseInt(limit as string)
      });
      
      res.json(entries);
    } catch (error) {
      console.error("Error fetching journal entries:", error);
      res.status(500).json({ message: "Failed to fetch journal entries" });
    }
  });

  app.get('/api/journal-entries/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const entryId = parseInt(req.params.id);
      
      const entry = await storage.getJournalEntry(userId, entryId);
      if (!entry) {
        return res.status(404).json({ message: "Journal entry not found" });
      }
      
      res.json(entry);
    } catch (error) {
      console.error("Error fetching journal entry:", error);
      res.status(500).json({ message: "Failed to fetch journal entry" });
    }
  });

  app.put('/api/journal-entries/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const entryId = parseInt(req.params.id);
      const { emotion, intensity, trigger, prompt, subquestions, content, tags } = req.body;
      
      const entry = await storage.updateJournalEntry(userId, entryId, { 
        emotion, 
        intensity, 
        trigger, 
        prompt, 
        subquestions, 
        content, 
        tags 
      });
      if (!entry) {
        return res.status(404).json({ message: "Journal entry not found" });
      }
      
      res.json(entry);
    } catch (error) {
      console.error("Error updating journal entry:", error);
      res.status(500).json({ message: "Failed to update journal entry" });
    }
  });

  app.delete('/api/journal-entries/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const entryId = parseInt(req.params.id);
      
      const success = await storage.deleteJournalEntry(userId, entryId);
      if (!success) {
        return res.status(404).json({ message: "Journal entry not found" });
      }
      
      res.json({ message: "Journal entry deleted successfully" });
    } catch (error) {
      console.error("Error deleting journal entry:", error);
      res.status(500).json({ message: "Failed to delete journal entry" });
    }
  });

  // AI prompt generation
  app.post('/api/prompts/generate', isAuthenticated, async (req: any, res) => {
    try {
      const { emotion, intensity, trigger, previousPrompts } = req.body;
      
      if (!emotion || typeof intensity !== 'number' || !trigger) {
        return res.status(400).json({ message: "Missing required parameters" });
      }

      const promptText = await generateSimpleShadowPrompt(emotion, intensity, trigger);
      const prompt = { prompt: promptText, subquestions: [] };
      
      res.json(prompt);
    } catch (error) {
      console.error("Prompt generation error:", error);
      res.status(500).json({ message: "Failed to generate prompt" });
    }
  });

  // Daily reflection generation
  app.get('/api/daily-reflection', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const shadowAssessment = await storage.getLatestShadowAssessment(userId);
      
      if (!shadowAssessment) {
        return res.json({ reflection: "Begin your shadow work journey by taking the Shadow Integration Assessment." });
      }

      // Generate reflection based on overall integration level
      let reflectionPrompt = "";
      if (shadowAssessment.overallScore <= 40) {
        reflectionPrompt = "early stage shadow work with foundational awareness building";
      } else if (shadowAssessment.overallScore <= 70) {
        reflectionPrompt = "developing shadow integration with active skill building";
      } else if (shadowAssessment.overallScore <= 90) {
        reflectionPrompt = "integrated shadow work with strong foundational practices";
      } else {
        reflectionPrompt = "advanced shadow integration with capacity to guide others";
      }

      const reflection = await getDailyReflection();
      res.json({ reflection });
    } catch (error) {
      console.error("Daily reflection generation error:", error);
      res.status(500).json({ message: "Failed to generate daily reflection" });
    }
  });

  // Dashboard data
  app.get('/api/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      const [shadowAssessment, recentEntries, stats, emotionTrends] = await Promise.all([
        storage.getLatestShadowAssessment(userId),
        storage.getJournalEntries(userId, { page: 1, limit: 3 }),
        storage.getUserStats(userId),
        storage.getEmotionTrends(userId)
      ]);
      
      res.json({
        shadowAssessment,
        recentEntries: recentEntries.entries,
        stats,
        emotionTrends
      });
    } catch (error) {
      console.error("Dashboard data error:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  // User settings
  app.get('/api/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const settings = await storage.getUserSettings(userId);
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.put('/api/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const settingsData = insertUserSettingsSchema.parse({
        ...req.body,
        userId
      });
      
      const settings = await storage.updateUserSettings(settingsData);
      res.json(settings);
    } catch (error) {
      console.error("Settings update error:", error);
      res.status(500).json({ message: "Failed to update settings" });
    }
  });



  // Shadow Integration Assessment routes
  app.post('/api/shadow-assessment', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const assessment = await storage.createShadowAssessment({
        userId,
        ...req.body,
      });
      res.json(assessment);
    } catch (error) {
      console.error("Error creating shadow assessment:", error);
      res.status(500).json({ message: "Failed to save shadow assessment" });
    }
  });

  app.get('/api/shadow-assessment/latest', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const assessment = await storage.getLatestShadowAssessment(userId);
      res.json(assessment);
    } catch (error) {
      console.error("Error fetching latest shadow assessment:", error);
      res.status(500).json({ message: "Failed to fetch shadow assessment" });
    }
  });

  app.get('/api/shadow-assessments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const assessments = await storage.getAllShadowAssessments(userId);
      res.json(assessments);
    } catch (error) {
      console.error("Error fetching shadow assessments:", error);
      res.status(500).json({ message: "Failed to fetch shadow assessments" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
