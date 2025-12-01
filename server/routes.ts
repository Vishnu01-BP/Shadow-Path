import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, upsertUserFromClerk } from "./clerkAuth";
import { clerkClient } from "@clerk/express";
import { generateTherapeuticPrompt, generateSimpleShadowPrompt, generateShadowWorkAnalysis, generateJournalInsights, generateAssessmentInsights } from "./openai";
import { getDailyReflection } from "./dailyReflection";
import { insertJournalEntrySchema, insertUserSettingsSchema } from "@shared/schema";
import { SubscriptionService } from "./subscriptionService";
import Stripe from "stripe";
import { db } from "./db";
import { users, journalEntries, assessments, shadowIntegrationAssessments, assessmentInsights, insertAssessmentInsightsSchema } from "@shared/schema";
import { eq, and, sql } from "drizzle-orm";

// PostgreSQL integer max value is 2147483647
const MAX_INT = 2147483647;

// Helper function to validate and parse integer ID from request params
function parseValidId(idString: string): number | null {
  const id = parseInt(idString, 10);
  if (isNaN(id) || id < 1 || id > MAX_INT) {
    return null;
  }
  return id;
}

export async function registerRoutes(app: Express): Promise<Server> {
  console.log('Setting up authentication...');
  // Auth middleware - setup after environment variables are configured
  setupAuth(app);

  console.log('Setting up routes...');

  // Initialize subscription plans on startup (skip if missing Stripe)
  try {
    if (process.env.STRIPE_SECRET_KEY) {
      console.log('Initializing subscription plans...');
      await SubscriptionService.initializePlans();
      console.log('Subscription plans initialized successfully');
    } else {
      console.log("Skipping subscription plan initialization - no Stripe key");
    }
  } catch (error) {
    console.log("Warning: Could not initialize subscription plans:", error);
  }

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Get user from Clerk and sync with our database
      const clerkUser = await clerkClient.users.getUser(userId);
      await upsertUserFromClerk(clerkUser);

      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Update user profile
  app.patch('/api/user/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const { firstName, lastName } = req.body;

      if (!firstName || firstName.trim() === '') {
        return res.status(400).json({ message: "First name is required" });
      }

      const updatedUser = await storage.updateUserProfile(userId, {
        firstName: firstName.trim(),
        lastName: lastName?.trim() || null,
      });

      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating user profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Assessment routes with strict usage limit enforcement
  app.post('/api/assessments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Check if user can create assessment with real-time count
      const canCreate = await SubscriptionService.canCreateAssessment(userId);
      if (!canCreate.allowed) {
        return res.status(403).json({ 
          message: canCreate.reason,
          needsUpgrade: true 
        });
      }

      // Double-check limit right before creation to prevent race conditions
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      const hasActiveSubscription = user?.subscriptionStatus === 'active' && user?.subscriptionPlan !== 'free';

      if (!hasActiveSubscription) {
        const [assessmentCount] = await db
          .select({ count: sql<number>`count(*)` })
          .from(shadowIntegrationAssessments)
          .where(eq(shadowIntegrationAssessments.userId, userId));

        if ((assessmentCount?.count || 0) >= 1) {
          return res.status(403).json({ 
            message: "Free tier limit reached. Upgrade to take more assessments.",
            needsUpgrade: true 
          });
        }
      }

      const assessment = await storage.createAssessment({
        userId,
        ...req.body,
      });

      res.json(assessment);
    } catch (error) {
      console.error("Error creating assessment:", error);
      res.status(500).json({ message: "Failed to create assessment" });
    }
  });

  app.get('/api/assessments/latest', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const assessment = await storage.getLatestAssessment(userId);
      res.json(assessment);
    } catch (error) {
      console.error("Error fetching latest assessment:", error);
      res.status(500).json({ message: "Failed to fetch latest assessment" });
    }
  });

  app.post('/api/journal-entries', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Double-check limit with real-time count to prevent race conditions
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      const hasActiveSubscription = user?.subscriptionStatus === 'active' && user?.subscriptionPlan !== 'free';

      if (!hasActiveSubscription) {
        const [journalCount] = await db
          .select({ count: sql<number>`count(*)` })
          .from(journalEntries)
          .where(
            and(
              eq(journalEntries.userId, userId),
              sql`EXTRACT(MONTH FROM ${journalEntries.createdAt}) = EXTRACT(MONTH FROM CURRENT_DATE)`,
              sql`EXTRACT(YEAR FROM ${journalEntries.createdAt}) = EXTRACT(YEAR FROM CURRENT_DATE)`
            )
          );

        const used = journalCount?.count || 0;

        if (used >= 5) {
          return res.status(403).json({ 
            message: "Free tier limit reached. Upgrade to continue journaling.",
            needsUpgrade: true
          });
        }
      }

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
      const userId = req.userId;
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
      const userId = req.userId;
      const entryId = parseValidId(req.params.id);
      if (entryId === null) {
        return res.status(400).json({ message: "Invalid journal entry ID" });
      }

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
      const userId = req.userId;
      const entryId = parseValidId(req.params.id);
      if (entryId === null) {
        return res.status(400).json({ message: "Invalid journal entry ID" });
      }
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

  // Generate AI insights for journal entry
  app.post('/api/journal/insights', isAuthenticated, async (req: any, res) => {
    try {
      const { emotion, intensity, trigger, prompt, content, entryId } = req.body;
      const userId = req.userId;

      const insights = await generateJournalInsights(emotion, intensity, trigger, prompt, content);

      // If entryId is provided, save insights to the database
      if (entryId) {
        await storage.updateJournalEntry(userId, entryId, { aiInsights: insights });
      }

      res.json(insights);
    } catch (error) {
      console.error("Error generating journal insights:", error);
      res.status(500).json({ message: "Failed to generate insights" });
    }
  });

  // Get journal entry with insights by ID
  app.get('/api/journal-entries/:id/insights', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const entryId = parseValidId(req.params.id);
      if (entryId === null) {
        return res.status(400).json({ message: "Invalid journal entry ID" });
      }

      const entry = await storage.getJournalEntry(userId, entryId);
      if (!entry) {
        return res.status(404).json({ message: "Journal entry not found" });
      }

      // If entry doesn't have insights, generate them
      if (!entry.aiInsights) {
        const insights = await generateJournalInsights(
          entry.emotion, 
          entry.intensity, 
          entry.trigger, 
          entry.prompt, 
          entry.content
        );

        // Save insights to database
        await storage.updateJournalEntry(userId, entryId, { aiInsights: insights });
        entry.aiInsights = insights;
      }

      res.json(entry);
    } catch (error) {
      console.error("Error fetching journal entry with insights:", error);
      res.status(500).json({ message: "Failed to fetch entry insights" });
    }
  });

  app.delete('/api/journal-entries/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const entryId = parseValidId(req.params.id);
      if (entryId === null) {
        return res.status(400).json({ message: "Invalid journal entry ID" });
      }

      const deleted = await storage.deleteJournalEntry(userId, entryId);
      if (!deleted) {
        return res.status(404).json({ message: "Journal entry not found" });
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting journal entry:", error);
      res.status(500).json({ message: "Failed to delete journal entry" });
    }
  });

  // Legacy journal route with strict usage enforcement
  app.post('/api/journal', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Double-check limit with real-time count to prevent race conditions
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      const hasActiveSubscription = user?.subscriptionStatus === 'active' && user?.subscriptionPlan !== 'free';

      if (!hasActiveSubscription) {
        const [journalCount] = await db
          .select({ count: sql<number>`count(*)` })
          .from(journalEntries)
          .where(
            and(
              eq(journalEntries.userId, userId),
              sql`EXTRACT(MONTH FROM ${journalEntries.createdAt}) = EXTRACT(MONTH FROM CURRENT_DATE)`,
              sql`EXTRACT(YEAR FROM ${journalEntries.createdAt}) = EXTRACT(YEAR FROM CURRENT_DATE)`
            )
          );

        const used = journalCount?.count || 0;

        if (used >= 5) {
          return res.status(403).json({ 
            message: "Free tier limit reached. Upgrade to continue journaling.",
            needsUpgrade: true
          });
        }
      }

      // Transform the request body to match ACTUAL database schema
      const { generatedPrompt, content, ...rest } = req.body;

      // Map to actual database columns
      const entryData = {
        userId,
        emotion: rest.emotion || "unknown",
        intensity: rest.intensity || 5,
        trigger: rest.trigger || "Not specified",
        content: content || "No reflection provided", // User's reflection
        prompt: generatedPrompt || {}, // AI prompt data as JSONB
        insights: null // Will be populated later by AI analysis
      };

      const entry = await storage.createJournalEntry(entryData);
      res.json(entry);
    } catch (error) {
      console.error("Journal entry creation error:", error);
      res.status(500).json({ message: "Failed to create journal entry" });
    }
  });

  // User settings routes
  app.get('/api/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const settings = await storage.getUserSettings(userId);
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  // Data export route
  app.get('/api/export-data', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Fetch all user data
      const [
        journalEntries,
        assessments, 
        shadowAssessments,
        settings
      ] = await Promise.all([
        storage.getJournalEntries(userId, { page: 1, limit: 1000 }), // Get all entries
        storage.getAllAssessments(userId),
        storage.getAllShadowAssessments(userId),
        storage.getUserSettings(userId)
      ]);

      const exportData = {
        exportDate: new Date().toISOString(),
        user: {
          id: userId,
          // Don't include sensitive user data like email
        },
        settings,
        journalEntries: journalEntries.entries,
        personalityAssessments: assessments,
        shadowIntegrationAssessments: shadowAssessments,
        statistics: {
          totalJournalEntries: journalEntries.total,
          totalAssessments: assessments.length,
          totalShadowAssessments: shadowAssessments.length
        }
      };

      res.json(exportData);
    } catch (error) {
      console.error("Error exporting data:", error);
      res.status(500).json({ message: "Failed to export data" });
    }
  });

  // Delete account route
  app.delete('/api/delete-account', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Delete all user data in the correct order (respecting foreign key constraints)
      await Promise.all([
        storage.deleteAllJournalEntries(userId),
        storage.deleteAllAssessments(userId),
        storage.deleteAllShadowAssessments(userId),
        storage.deleteUserSettings(userId)
      ]);

      // Finally delete the user account
      await storage.deleteUser(userId);

      // Clear the session
      req.session.destroy((err: any) => {
        if (err) {
          console.error('Session destruction error:', err);
        }
      });

      res.json({ message: "Account deleted successfully" });
    } catch (error) {
      console.error("Error deleting account:", error);
      res.status(500).json({ message: "Failed to delete account" });
    }
  });

  app.post('/api/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const settingsData = insertUserSettingsSchema.parse({
        ...req.body,
        userId
      });

      const settings = await storage.updateUserSettings(settingsData);
      res.json(settings);
    } catch (error) {
      console.error("Error updating settings:", error);
      res.status(500).json({ message: "Failed to update settings" });
    }
  });

  app.put('/api/settings', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const settingsData = insertUserSettingsSchema.parse({
        ...req.body,
        userId
      });

      const settings = await storage.updateUserSettings(settingsData);
      res.json(settings);
    } catch (error) {
      console.error("Error updating settings:", error);
      res.status(500).json({ message: "Failed to update settings" });
    }
  });

  // AI prompt generation
  app.post('/api/prompts/generate', isAuthenticated, async (req: any, res) => {
    try {
      const { emotion, intensity, trigger, previousPrompts } = req.body;

      if (!emotion || typeof intensity !== 'number' || !trigger) {
        return res.status(400).json({ message: "Missing required parameters" });
      }

      const promptData = await generateTherapeuticPrompt({ emotion, intensity, trigger, previousPrompts });

      res.json(promptData);
    } catch (error) {
      console.error("Prompt generation error:", error);
      res.status(500).json({ message: "Failed to generate prompt" });
    }
  });

  // Daily reflection generation
  app.get('/api/daily-reflection', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const shadowAssessment = await storage.getLatestShadowAssessment(userId);

      let reflectionPrompt = "";
      if (shadowAssessment) {
        // Use shadow assessment data for personalized reflection
        reflectionPrompt = `Generate a daily shadow work reflection for someone with the following shadow integration profile: overall score ${shadowAssessment.overallScore}/100, self-awareness: ${shadowAssessment.selfAwarenessScore}/100, emotional regulation: ${shadowAssessment.emotionalRegulationScore}/100, relationship integration: ${shadowAssessment.relationshipIntegrationScore}/100, inner critic work: ${shadowAssessment.innerCriticWorkScore}/100, projection awareness: ${shadowAssessment.projectionAwarenessScore}/100, integration practices: ${shadowAssessment.integrationPracticesScore}/100. Create a reflection that addresses their specific growth areas.`;
      }

      const reflection = await getDailyReflection();
      res.json({ reflection });
    } catch (error) {
      console.error("Daily reflection error:", error);
      res.status(500).json({ message: "Failed to generate daily reflection" });
    }
  });

  // Dashboard data
  app.get('/api/dashboard', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      const [stats, emotionTrends, shadowAssessment, recentEntries] = await Promise.all([
        storage.getUserStats(userId),
        storage.getEmotionTrends(userId),
        storage.getLatestShadowAssessment(userId),
        storage.getJournalEntries(userId, { page: 1, limit: 5 })
      ]);

      res.json({
        stats,
        emotionTrends,
        shadowAssessment,
        recentEntries: recentEntries.entries
      });
    } catch (error) {
      console.error("Dashboard error:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  });

  // Shadow Integration Assessment routes
  app.post('/api/shadow-assessment', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Double-check assessment limit with real-time count
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      const hasActiveSubscription = user?.subscriptionStatus === 'active' && user?.subscriptionPlan !== 'free';

      if (!hasActiveSubscription) {
        const [assessmentCount] = await db
          .select({ count: sql<number>`count(*)` })
          .from(shadowIntegrationAssessments)
          .where(eq(shadowIntegrationAssessments.userId, userId));

        if ((assessmentCount?.count || 0) >= 1) {
          return res.status(403).json({ 
            message: "Free tier limit reached. Upgrade to take more assessments.",
            needsUpgrade: true 
          });
        }
      }

      const assessment = await storage.createShadowAssessment({
        userId,
        ...req.body,
      });

      // AI insights generation removed for improved performance

      res.json(assessment);
    } catch (error) {
      console.error("Error creating shadow assessment:", error);
      res.status(500).json({ message: "Failed to save shadow assessment" });
    }
  });

  app.get('/api/shadow-assessment/latest', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const assessment = await storage.getLatestShadowAssessment(userId);
      res.json(assessment);
    } catch (error) {
      console.error("Error fetching latest shadow assessment:", error);
      res.status(500).json({ message: "Failed to fetch latest shadow assessment" });
    }
  });

  // Get assessment insights
  app.get('/api/assessment-insights/:assessmentId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const assessmentId = parseInt(req.params.assessmentId);

      const insights = await db.select()
        .from(assessmentInsights)
        .where(and(
          eq(assessmentInsights.userId, userId),
          eq(assessmentInsights.assessmentId, assessmentId)
        ))
        .limit(1);

      if (insights.length === 0) {
        return res.status(404).json({ message: "No insights found for this assessment" });
      }

      res.json(insights[0]);
    } catch (error) {
      console.error("Error fetching assessment insights:", error);
      res.status(500).json({ message: "Failed to fetch assessment insights" });
    }
  });

  app.get('/api/shadow-assessments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const assessments = await storage.getAllShadowAssessments(userId);
      res.json(assessments);
    } catch (error) {
      console.error("Error fetching shadow assessments:", error);
      res.status(500).json({ message: "Failed to fetch shadow assessments" });
    }
  });

  // Feature access and subscription routes
  app.get("/api/feature-access", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const featureAccess = await SubscriptionService.getUserFeatureAccess(userId);
      res.json(featureAccess);
    } catch (error) {
      console.error("Error fetching feature access:", error);
      res.status(500).json({ message: "Failed to fetch feature access" });
    }
  });

  app.get("/api/usage-stats", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const usageStats = await SubscriptionService.getUserUsageStats(userId);
      res.json(usageStats);
    } catch (error) {
      console.error("Error fetching usage stats:", error);
      res.status(500).json({ message: "Failed to fetch usage stats" });
    }
  });

  app.get("/api/subscription-plans", async (req, res) => {
    try {
      const plans = await SubscriptionService.getAllPlans();
      res.json(plans);
    } catch (error) {
      console.error("Error fetching subscription plans:", error);
      res.status(500).json({ message: "Failed to fetch subscription plans" });
    }
  });

  // Subscription and payment routes
  app.get('/api/subscription/plans', async (req, res) => {
    try {
      const plans = await SubscriptionService.getAllPlans();
      res.json(plans);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get('/api/subscription/usage', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const usage = await SubscriptionService.getUserUsage(userId);
      const user = await storage.getUser(userId);

      // If subscription status is incomplete or expired, treat as free user
      const effectivePlan = (user?.subscriptionStatus === 'active' && user?.subscriptionPlan !== 'free') 
        ? user.subscriptionPlan 
        : 'free';

      const effectiveStatus = (user?.subscriptionStatus === 'active' && user?.subscriptionPlan !== 'free')
        ? user.subscriptionStatus
        : 'active';

      res.json({
        usage,
        subscriptionPlan: effectivePlan,
        subscriptionStatus: effectiveStatus,
        subscriptionEndsAt: effectivePlan === 'free' ? null : user?.subscriptionEndsAt
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/subscription/create', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const { planId } = req.body;

      if (!planId || planId === 'free') {
        return res.status(400).json({ error: 'Invalid plan selected' });
      }

      const result = await SubscriptionService.createSubscription(userId, planId);
      res.json(result);
    } catch (error: any) {
      console.error('Error creating subscription:', error);

      // Return specific error codes for better frontend handling
      if (error.message.includes('already have an active')) {
        return res.status(409).json({ 
          error: error.message,
          code: 'ALREADY_SUBSCRIBED'
        });
      }

      res.status(500).json({ 
        error: `Failed to create subscription: ${error.message}`,
        code: 'SUBSCRIPTION_ERROR'
      });
    }
  });

  app.post('/api/subscription/cancel', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      await SubscriptionService.cancelSubscription(userId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Retry incomplete payment
  app.post('/api/subscription/retry-payment', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;
      const user = await storage.getUser(userId);

      if (!user?.stripeSubscriptionId) {
        return res.status(400).json({ error: 'No subscription found' });
      }

      if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(500).json({ error: 'Stripe not configured' });
      }

      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
        apiVersion: "2023-10-16",
      });

      try {
        // Get the subscription
        const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId, {
          expand: ['latest_invoice.payment_intent']
        });

        if (subscription.status !== 'incomplete' && subscription.status !== 'incomplete_expired') {
          return res.status(400).json({ error: 'Subscription is not incomplete' });
        }

        const invoice = subscription.latest_invoice as Stripe.Invoice;
        const paymentIntent = invoice.payment_intent as Stripe.PaymentIntent;

        if (!paymentIntent.client_secret) {
          return res.status(400).json({ error: 'Unable to retry payment' });
        }

        res.json({ clientSecret: paymentIntent.client_secret });
      } catch (stripeError: any) {
        // If subscription doesn't exist in Stripe, clean up the database
        if (stripeError.code === 'resource_missing') {
          console.log(`Cleaning up non-existent subscription ${user.stripeSubscriptionId} for user ${userId}`);

          // Reset user subscription data
          await db.update(users)
            .set({
              subscriptionPlan: 'free',
              subscriptionStatus: 'active',
              stripeSubscriptionId: null,
              stripeCustomerId: null,
              subscriptionEndsAt: null
            })
            .where(eq(users.id, userId));

          return res.status(400).json({ 
            error: 'Subscription expired. Please create a new subscription.',
            shouldCreateNew: true 
          });
        }
        throw stripeError;
      }
    } catch (error: any) {
      console.error('Retry payment error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // Billing portal endpoint removed per user request

  // Stripe webhooks - we need raw body for signature verification
  app.post('/api/webhooks/stripe', async (req: any, res) => {
    try {
      if (!process.env.STRIPE_SECRET_KEY) {
        console.error('STRIPE_SECRET_KEY not configured');
        return res.status(500).json({ error: 'Stripe not configured' });
      }

      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
        apiVersion: "2023-10-16",
      });

      const sig = req.headers['stripe-signature'] as string;
      const isDev = process.env.CLERK_ENV === 'dev';

      // Select the correct webhook secret based on environment
      let endpointSecret: string | undefined;
      if (isDev) {
        endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
      } else {
        endpointSecret = process.env.STRIPE_WEBHOOK_SECRET_PROD;
      }

      // Enhanced logging for production webhook debugging
      console.log('=== WEBHOOK DEBUG INFO ===');
      console.log('CLERK_ENV:', process.env.CLERK_ENV);
      console.log('isDev:', isDev);
      console.log('Using webhook secret:', isDev ? 'DEVELOPMENT' : 'PRODUCTION');
      console.log('Endpoint secret configured:', !!endpointSecret);
      console.log('Endpoint secret prefix:', endpointSecret?.substring(0, 10) + '...');
      console.log('Signature present:', !!sig);
      console.log('Webhook body type:', typeof req.body);
      console.log('Webhook body is Buffer:', Buffer.isBuffer(req.body));
      console.log('Request headers:', JSON.stringify(req.headers, null, 2));
      console.log('==========================');

      let event: Stripe.Event;

      // Verify webhook signature for security
      if (endpointSecret && sig) {
        try {
          event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
          console.log('✅ Webhook signature verified successfully');
          console.log('Event type:', event.type);
          console.log('Event ID:', event.id);
        } catch (err: any) {
          console.error('❌ Webhook signature verification failed:', err.message);
          return res.status(401).json({ error: 'Webhook signature verification failed' });
        }
      } else {
        console.error('❌ Missing webhook secret or signature');
        return res.status(401).json({ error: 'Missing webhook secret or signature' });
      }

      // Add detailed event logging for debugging
      console.log('Event object keys:', Object.keys(event));
      console.log('Event type:', event?.type);
      console.log('Event ID:', event?.id);
      // console.log('Event data preview:', JSON.stringify(event, null, 2).substring(0, 500) + '...');

      console.log('Processing Stripe webhook:', event.type, event.id);
      await SubscriptionService.handleStripeWebhook(event);

      res.json({ received: true });
    } catch (error: any) {
      console.error('Webhook processing error:', error);
      res.status(400).json({ error: error.message });
    }
  });

  // Enhanced journal creation with usage tracking
  app.post('/api/journal-entries', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Check if user can create journal entry
      const canCreate = await SubscriptionService.canCreateJournalEntry(userId);
      if (!canCreate.allowed) {
        return res.status(403).json({ error: canCreate.reason });
      }

      const body = insertJournalEntrySchema.parse(req.body);

      // If generatedPrompt is provided, store it as JSON in prompt column
      let entryData = { ...body, userId };
      if (req.body.generatedPrompt) {
        entryData.prompt = req.body.generatedPrompt;
      }

      const newEntry = await storage.createJournalEntry(entryData);

      // Increment usage for free users
      const user = await storage.getUser(userId);
      if (user?.subscriptionPlan === 'free') {
        // No need to track usage - we now use real-time database counts
      }

      res.json(newEntry);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Enhanced assessment creation with usage tracking
  app.post('/api/assessments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.userId;

      // Check if user can create assessment
      const canCreate = await SubscriptionService.canCreateAssessment(userId);
      if (!canCreate.allowed) {
        return res.status(403).json({ error: canCreate.reason });
      }

      const body = req.body;
      const newAssessment = await storage.createAssessment({ ...body, userId });

      // Increment usage for free users
      const user = await storage.getUser(userId);
      if (user?.subscriptionPlan === 'free') {
        // No need to track usage - we now use real-time database counts
      }

      res.json(newAssessment);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  return createServer(app);
}