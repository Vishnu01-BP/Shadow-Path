import { clerkMiddleware, getAuth } from "@clerk/express";
import type { Express, RequestHandler } from "express";
import { storage } from "./storage";

export function setupAuth(app: Express) {
  // Ensure CLERK_PUBLISHABLE_KEY is set for middleware
  if (!process.env.CLERK_PUBLISHABLE_KEY) {
    process.env.CLERK_PUBLISHABLE_KEY = process.env.VITE_CLERK_PUBLISHABLE_KEY;
  }

  console.log('ClerkAuth - Final verification at middleware setup:');
  console.log('CLERK_PUBLISHABLE_KEY:', process.env.CLERK_PUBLISHABLE_KEY?.substring(0, 20) + '...');
  console.log('CLERK_SECRET_KEY:', process.env.CLERK_SECRET_KEY?.substring(0, 20) + '...');

  // Add Clerk middleware
  app.use(clerkMiddleware());
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const { userId } = getAuth(req);

  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Store userId in req for easy access in routes
  (req as any).userId = userId;
  next();
};

export async function upsertUserFromClerk(clerkUser: any) {
  return await storage.upsertUser({
    id: clerkUser.id,
    email: clerkUser.emailAddresses[0]?.emailAddress || "",
    firstName: clerkUser.firstName || null,
    lastName: clerkUser.lastName || null,
    profileImageUrl: clerkUser.imageUrl || null,
  });
}