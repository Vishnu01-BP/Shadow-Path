import {
  users,
  assessments,
  journalEntries,
  userSettings,
  shadowIntegrationAssessments,
  dailyReflections,
  subscriptionPlans,
  userUsage,
  type User,
  type UpsertUser,
  type Assessment,
  type InsertAssessment,
  type JournalEntry,
  type InsertJournalEntry,
  type UserSettings,
  type InsertUserSettings,
  type ShadowIntegrationAssessment,
  type InsertShadowIntegrationAssessment,
  type DailyReflection,
  type InsertDailyReflection,
  type SubscriptionPlan,
  type UserUsage,
  type InsertUserUsage,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, count, sql, or } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserProfile(userId: string, profile: { firstName: string; lastName?: string | null }): Promise<User>;
  
  // Assessment operations
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getLatestAssessment(userId: string): Promise<Assessment | undefined>;
  getAllAssessments(userId: string): Promise<Assessment[]>;
  
  // Journal entry operations
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  getJournalEntries(userId: string, options: { page: number; limit: number }): Promise<{
    entries: JournalEntry[];
    total: number;
    hasMore: boolean;
  }>;
  getJournalEntry(userId: string, entryId: number): Promise<JournalEntry | undefined>;
  updateJournalEntry(userId: string, entryId: number, updates: { 
    emotion?: string; 
    intensity?: number; 
    trigger?: string; 
    prompt?: string; 
    subquestions?: string[]; 
    content?: string; 
    tags?: string[];
    aiInsights?: any;
  }): Promise<JournalEntry | undefined>;
  deleteJournalEntry(userId: string, entryId: number): Promise<boolean>;
  
  // User settings operations
  getUserSettings(userId: string): Promise<UserSettings | undefined>;
  updateUserSettings(settings: InsertUserSettings): Promise<UserSettings>;
  
  // Dashboard and stats
  getUserStats(userId: string): Promise<{
    totalEntries: number;
    currentStreak: number;
    monthlyEntries: number;
    newInsights: number;
  }>;
  
  // Emotion trends
  getEmotionTrends(userId: string): Promise<{
    emotion: string;
    count: number;
    avgIntensity: number;
  }[]>;
  
  // Shadow Integration Assessment operations
  createShadowAssessment(assessment: InsertShadowIntegrationAssessment): Promise<ShadowIntegrationAssessment>;
  getLatestShadowAssessment(userId: string): Promise<ShadowIntegrationAssessment | undefined>;
  getAllShadowAssessments(userId: string): Promise<ShadowIntegrationAssessment[]>;
  
  // Daily Reflection operations
  getTodayReflection(): Promise<DailyReflection | undefined>;
  createDailyReflection(reflection: InsertDailyReflection): Promise<DailyReflection>;
  
  // Account deletion operations
  deleteAllJournalEntries(userId: string): Promise<void>;
  deleteAllAssessments(userId: string): Promise<void>;
  deleteAllShadowAssessments(userId: string): Promise<void>;
  deleteUserSettings(userId: string): Promise<void>;
  deleteUser(userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    // Check if user exists by id first
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.id, userData.id));

    if (existingUser) {
      // Update existing user
      const [user] = await db
        .update(users)
        .set({
          ...userData,
          updatedAt: new Date(),
        })
        .where(eq(users.id, existingUser.id))
        .returning();
      return user;
    } else {
      // Insert new user
      const [user] = await db
        .insert(users)
        .values(userData)
        .returning();
      return user;
    }
  }

  async updateUserProfile(userId: string, profile: { firstName: string; lastName?: string | null }): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        firstName: profile.firstName,
        lastName: profile.lastName,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Assessment operations
  async createAssessment(assessment: InsertAssessment): Promise<Assessment> {
    const [result] = await db
      .insert(assessments)
      .values(assessment)
      .returning();
    return result;
  }

  async getLatestAssessment(userId: string): Promise<Assessment | undefined> {
    const [assessment] = await db
      .select()
      .from(assessments)
      .where(eq(assessments.userId, userId))
      .orderBy(desc(assessments.createdAt))
      .limit(1);
    return assessment;
  }

  async getAllAssessments(userId: string): Promise<Assessment[]> {
    const userAssessments = await db
      .select()
      .from(assessments)
      .where(eq(assessments.userId, userId))
      .orderBy(desc(assessments.createdAt));
    return userAssessments;
  }

  // Journal entry operations
  async createJournalEntry(entry: any): Promise<any> {
    const [result] = await db
      .insert(journalEntries)
      .values({
        ...entry,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();
    return result;
  }

  async getJournalEntries(userId: string, options: { page: number; limit: number }): Promise<{
    entries: JournalEntry[];
    total: number;
    hasMore: boolean;
  }> {
    const offset = (options.page - 1) * options.limit;
    
    const [entries, totalResult] = await Promise.all([
      db
        .select()
        .from(journalEntries)
        .where(eq(journalEntries.userId, userId))
        .orderBy(desc(journalEntries.createdAt))
        .limit(options.limit)
        .offset(offset),
      db
        .select({ count: count() })
        .from(journalEntries)
        .where(eq(journalEntries.userId, userId))
    ]);

    const total = totalResult[0].count;
    const hasMore = offset + entries.length < total;

    return { entries, total, hasMore };
  }

  async getJournalEntry(userId: string, entryId: number): Promise<JournalEntry | undefined> {
    const [entry] = await db
      .select()
      .from(journalEntries)
      .where(and(eq(journalEntries.id, entryId), eq(journalEntries.userId, userId)));
    return entry;
  }

  async updateJournalEntry(userId: string, entryId: number, updates: { 
    emotion?: string; 
    intensity?: number; 
    trigger?: string; 
    prompt?: string; 
    subquestions?: string[]; 
    content?: string; 
    tags?: string[];
    aiInsights?: any;
  }): Promise<JournalEntry | undefined> {
    const [entry] = await db
      .update(journalEntries)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(and(eq(journalEntries.id, entryId), eq(journalEntries.userId, userId)))
      .returning();
    return entry;
  }

  async deleteJournalEntry(userId: string, entryId: number): Promise<boolean> {
    const result = await db
      .delete(journalEntries)
      .where(and(eq(journalEntries.id, entryId), eq(journalEntries.userId, userId)));
    return (result.rowCount || 0) > 0;
  }

  // User settings operations
  async getUserSettings(userId: string): Promise<UserSettings | undefined> {
    const [settings] = await db
      .select()
      .from(userSettings)
      .where(eq(userSettings.userId, userId));
    return settings;
  }

  async updateUserSettings(settings: InsertUserSettings): Promise<UserSettings> {
    const [result] = await db
      .insert(userSettings)
      .values({
        ...settings,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: userSettings.userId,
        set: {
          ...settings,
          updatedAt: new Date(),
        },
      })
      .returning();
    return result;
  }

  // Dashboard and stats
  async getUserStats(userId: string): Promise<{
    totalEntries: number;
    currentStreak: number;
    monthlyEntries: number;
    newInsights: number;
  }> {
    // Get total entries
    const [totalResult] = await db
      .select({ count: count() })
      .from(journalEntries)
      .where(eq(journalEntries.userId, userId));

    // Get monthly entries (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const [monthlyResult] = await db
      .select({ count: count() })
      .from(journalEntries)
      .where(and(
        eq(journalEntries.userId, userId),
        sql`${journalEntries.createdAt} >= ${thirtyDaysAgo.toISOString()}`
      ));

    // Calculate current streak (consecutive days with entries)
    const entries = await db
      .select({
        createdAt: journalEntries.createdAt,
      })
      .from(journalEntries)
      .where(eq(journalEntries.userId, userId))
      .orderBy(desc(journalEntries.createdAt));

    let currentStreak = 0;
    if (entries.length > 0) {
      const uniqueDays = new Set<string>();
      
      // Group entries by day
      for (const entry of entries) {
        if (entry.createdAt) {
          const dayKey = entry.createdAt.toISOString().split('T')[0];
          uniqueDays.add(dayKey);
        }
      }
      
      const sortedDays = Array.from(uniqueDays).sort().reverse();
      const today = new Date().toISOString().split('T')[0];
      
      // Check if user has an entry today or yesterday (to account for timezone differences)
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = yesterday.toISOString().split('T')[0];
      
      if (sortedDays.includes(today) || sortedDays.includes(yesterdayKey)) {
        currentStreak = 1;
        
        // Count consecutive days going backwards
        for (let i = 1; i < sortedDays.length; i++) {
          const currentDay = new Date(sortedDays[i-1]);
          const nextDay = new Date(sortedDays[i]);
          const diffTime = currentDay.getTime() - nextDay.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          
          if (diffDays === 1) {
            currentStreak++;
          } else {
            break;
          }
        }
      }
    }

    return {
      totalEntries: totalResult.count,
      currentStreak,
      monthlyEntries: monthlyResult.count,
      newInsights: Math.floor(totalResult.count / 5), // Every 5 entries = 1 insight
    };
  }

  async getEmotionTrends(userId: string): Promise<{
    emotion: string;
    count: number;
    avgIntensity: number;
  }[]> {
    // Get all entries for this user
    const entries = await db
      .select({
        emotion: journalEntries.emotion,
        intensity: journalEntries.intensity,
      })
      .from(journalEntries)
      .where(eq(journalEntries.userId, userId));

    // Group by emotion and calculate stats
    const emotionMap = new Map<string, { count: number; totalIntensity: number }>();
    
    for (const entry of entries) {
      const existing = emotionMap.get(entry.emotion) || { count: 0, totalIntensity: 0 };
      emotionMap.set(entry.emotion, {
        count: existing.count + 1,
        totalIntensity: existing.totalIntensity + entry.intensity
      });
    }

    // Convert to array and sort by count
    const trends = Array.from(emotionMap.entries())
      .map(([emotion, data]) => ({
        emotion,
        count: data.count,
        avgIntensity: Math.round(data.totalIntensity / data.count)
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return trends;
  }

  // Shadow Integration Assessment operations
  async createShadowAssessment(assessment: InsertShadowIntegrationAssessment): Promise<ShadowIntegrationAssessment> {
    const [result] = await db
      .insert(shadowIntegrationAssessments)
      .values({
        ...assessment,
        createdAt: new Date(),
      })
      .returning();
    return result;
  }

  async getLatestShadowAssessment(userId: string): Promise<ShadowIntegrationAssessment | undefined> {
    const [assessment] = await db
      .select()
      .from(shadowIntegrationAssessments)
      .where(eq(shadowIntegrationAssessments.userId, userId))
      .orderBy(desc(shadowIntegrationAssessments.createdAt))
      .limit(1);
    return assessment;
  }

  async getAllShadowAssessments(userId: string): Promise<ShadowIntegrationAssessment[]> {
    return await db
      .select()
      .from(shadowIntegrationAssessments)
      .where(eq(shadowIntegrationAssessments.userId, userId))
      .orderBy(desc(shadowIntegrationAssessments.createdAt));
  }

  // Daily Reflection operations
  async getTodayReflection(): Promise<DailyReflection | undefined> {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    const [reflection] = await db
      .select()
      .from(dailyReflections)
      .where(eq(dailyReflections.reflectionDate, today))
      .limit(1);
    return reflection;
  }

  async createDailyReflection(reflection: InsertDailyReflection): Promise<DailyReflection> {
    const [result] = await db
      .insert(dailyReflections)
      .values({
        ...reflection,
        createdAt: new Date(),
      })
      .returning();
    return result;
  }

  // Account deletion operations
  async deleteAllJournalEntries(userId: string): Promise<void> {
    await db.delete(journalEntries).where(eq(journalEntries.userId, userId));
  }

  async deleteAllAssessments(userId: string): Promise<void> {
    await db.delete(assessments).where(eq(assessments.userId, userId));
  }

  async deleteAllShadowAssessments(userId: string): Promise<void> {
    await db.delete(shadowIntegrationAssessments).where(eq(shadowIntegrationAssessments.userId, userId));
  }

  async deleteUserSettings(userId: string): Promise<void> {
    await db.delete(userSettings).where(eq(userSettings.userId, userId));
  }

  async deleteUser(userId: string): Promise<void> {
    await db.delete(users).where(eq(users.id, userId));
  }

  // Subscription and usage methods
  async updateUserSubscription(
    userId: string, 
    planId: string, 
    stripeCustomerId?: string, 
    stripeSubscriptionId?: string
  ): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        subscriptionPlan: planId,
        subscriptionStatus: "active",
        stripeCustomerId,
        stripeSubscriptionId,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getUserUsage(userId: string, month: number, year: number): Promise<UserUsage | undefined> {
    const [usage] = await db
      .select()
      .from(userUsage)
      .where(
        and(
          eq(userUsage.userId, userId),
          eq(userUsage.month, month),
          eq(userUsage.year, year)
        )
      );
    return usage;
  }

  async upsertUserUsage(usageData: InsertUserUsage): Promise<UserUsage> {
    const [usage] = await db
      .insert(userUsage)
      .values(usageData)
      .onConflictDoUpdate({
        target: [userUsage.userId, userUsage.month, userUsage.year],
        set: {
          ...usageData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return usage;
  }

  async getAllSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    return await db.select().from(subscriptionPlans);
  }
}

export const storage = new DatabaseStorage();
