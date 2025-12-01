import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
  integer,
  boolean,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  subscriptionPlan: varchar("subscription_plan").default("free"), // free, monthly, yearly
  subscriptionStatus: varchar("subscription_status").default("active"), // active, canceled, past_due
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  subscriptionEndsAt: timestamp("subscription_ends_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Psychological archetypes and assessment results
export const assessments = pgTable("assessments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  archetype: varchar("archetype").notNull(), // perfectionist, people-pleaser, rebel, etc.
  integrationScore: integer("integration_score").notNull(), // 0-100
  responses: jsonb("responses").notNull(), // array of assessment responses
  percentageBreakdown: jsonb("percentage_breakdown"), // archetype percentage distribution
  createdAt: timestamp("created_at").defaultNow(),
});

// Journal entries
export const journalEntries = pgTable("journal_entries", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  emotion: varchar("emotion").notNull(), // anger, sadness, anxiety, etc.
  intensity: integer("intensity").notNull(), // 1-10
  trigger: text("trigger").notNull(), // what triggered this emotion
  prompt: text("prompt").notNull(), // main therapeutic prompt
  subquestions: text("subquestions").array(), // follow-up questions
  promptData: jsonb("prompt_data"), // Complete AI-generated prompt JSON (prompt, whatsHappening, whyThisMatters, subquestions)
  content: text("content").notNull(),
  tags: text("tags").array(),
  aiInsights: jsonb("ai_insights"), // Store AI-generated insights
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User settings and preferences
export const userSettings = pgTable("user_settings", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id).unique(),
  theme: varchar("theme").default("light"), // light, dark
  reminderEnabled: boolean("reminder_enabled").default(false),
  reminderTime: varchar("reminder_time"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Schema types
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;

export type Assessment = typeof assessments.$inferSelect;
export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
});
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

export type JournalEntry = typeof journalEntries.$inferSelect;
export const insertJournalEntrySchema = createInsertSchema(journalEntries).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertJournalEntry = z.infer<typeof insertJournalEntrySchema>;

export type UserSettings = typeof userSettings.$inferSelect;
export const insertUserSettingsSchema = createInsertSchema(userSettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertUserSettings = z.infer<typeof insertUserSettingsSchema>;

// Subscription plans and usage tracking
export const subscriptionPlans = pgTable("subscription_plans", {
  id: varchar("id").primaryKey(), // free, monthly, yearly
  name: varchar("name").notNull(),
  price: integer("price").notNull(), // in cents
  interval: varchar("interval"), // month, year, null for free
  maxAssessments: integer("max_assessments"), // null for unlimited
  maxJournalEntries: integer("max_journal_entries"), // null for unlimited
  features: text("features").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

// User usage tracking
export const userUsage = pgTable("user_usage", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  month: integer("month").notNull(), // 1-12
  year: integer("year").notNull(),
  journalEntriesUsed: integer("journal_entries_used").default(0),
  assessmentsUsed: integer("assessments_used").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type SubscriptionPlan = typeof subscriptionPlans.$inferSelect;
export type UserUsage = typeof userUsage.$inferSelect;
export const insertUserUsageSchema = createInsertSchema(userUsage).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertUserUsage = z.infer<typeof insertUserUsageSchema>;

// Shadow Integration Assessment table
export const shadowIntegrationAssessments = pgTable("shadow_integration_assessments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  selfAwarenessScore: integer("self_awareness_score").notNull(),
  emotionalRegulationScore: integer("emotional_regulation_score").notNull(),
  relationshipIntegrationScore: integer("relationship_integration_score").notNull(),
  innerCriticWorkScore: integer("inner_critic_work_score").notNull(),
  projectionAwarenessScore: integer("projection_awareness_score").notNull(),
  integrationPracticesScore: integer("integration_practices_score").notNull(),
  overallScore: integer("overall_score").notNull(),
  responses: jsonb("responses").notNull(), // Store all responses for each dimension
  createdAt: timestamp("created_at").defaultNow(),
});

export type ShadowIntegrationAssessment = typeof shadowIntegrationAssessments.$inferSelect;
export const insertShadowIntegrationAssessmentSchema = createInsertSchema(shadowIntegrationAssessments).omit({
  id: true,
  createdAt: true,
});
export type InsertShadowIntegrationAssessment = z.infer<typeof insertShadowIntegrationAssessmentSchema>;

// Daily Reflections table
export const dailyReflections = pgTable("daily_reflections", {
  id: serial("id").primaryKey(),
  reflectionDate: varchar("reflection_date").notNull().unique(), // Format: YYYY-MM-DD
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type DailyReflection = typeof dailyReflections.$inferSelect;
export const insertDailyReflectionSchema = createInsertSchema(dailyReflections).omit({
  id: true,
  createdAt: true,
});
export type InsertDailyReflection = z.infer<typeof insertDailyReflectionSchema>;

// AI Assessment Insights table
export const assessmentInsights = pgTable("assessment_insights", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").notNull().references(() => users.id),
  assessmentId: integer("assessment_id").notNull().references(() => shadowIntegrationAssessments.id),
  personalizedInterpretation: text("personalized_interpretation").notNull(),
  educationalContent: text("educational_content").notNull(),
  recommendedPractices: text("recommended_practices").notNull(),
  journalingPrompts: text("journaling_prompts").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type AssessmentInsights = typeof assessmentInsights.$inferSelect;
export const insertAssessmentInsightsSchema = createInsertSchema(assessmentInsights).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertAssessmentInsights = z.infer<typeof insertAssessmentInsightsSchema>;


