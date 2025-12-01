import { generateDailyShadowReflection } from "./openai";
import { storage } from "./storage";

export async function getDailyReflection(): Promise<string> {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
  
  // Check if we already have a reflection for today in the database
  const existingReflection = await storage.getTodayReflection();
  if (existingReflection) {
    return existingReflection.content;
  }
  
  // Generate new reflection for today
  try {
    const reflection = await generateDailyShadowReflection();
    
    // Store the reflection in the database
    await storage.createDailyReflection({
      reflectionDate: today,
      content: reflection
    });
    
    return reflection;
  } catch (error) {
    console.error("Error generating daily reflection:", error);
    return "Notice what you resist in others today—it may be a disowned part of yourself seeking integration.";
  }
}