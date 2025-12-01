import { db } from "./db";
import { subscriptionPlans, userUsage, users, journalEntries, assessments, shadowIntegrationAssessments, type SubscriptionPlan, type User, type UserUsage } from "@shared/schema";
import { eq, and, sql } from "drizzle-orm";
import Stripe from "stripe";

// Initialize Stripe only if we have the secret key
let stripe: Stripe | null = null;

if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16",
  });
} else {
  console.warn('STRIPE_SECRET_KEY not found - subscription features will be disabled');
}

export class SubscriptionService {
  static async initializePlans() {
    const plans = [
      {
        id: "free",
        name: "Explorer",
        price: 0,
        interval: null,
        maxAssessments: 1,
        maxJournalEntries: 5,
        features: [
          "5 AI journal entries per month",
          "1 shadow integration assessment",
          "AI insights & analysis",
          "Daily reflection prompts",
          "Progress tracking"
        ]
      },
      {
        id: "monthly",
        name: "Transformer", 
        price: 1000, // $10 in cents
        interval: "month",
        maxAssessments: null, // unlimited
        maxJournalEntries: null, // unlimited
        features: [
          "Unlimited journal entries",
          "Unlimited assessments",
          "AI insights & analysis",
          "Detailed progress analytics",
          "Priority support"
        ]
      },
      {
        id: "yearly",
        name: "Master",
        price: 9600, // $96 in cents (20% savings)
        interval: "year",
        maxAssessments: null, // unlimited
        maxJournalEntries: null, // unlimited  
        features: [
          "Everything in Transformer",
          "20% savings ($24/year)",
          "Early access to new features",
          "Annual progress reports",
          "Premium shadow work content",
          "Direct support access"
        ]
      }
    ];

    for (const plan of plans) {
      await db.insert(subscriptionPlans)
        .values(plan)
        .onConflictDoUpdate({
          target: subscriptionPlans.id,
          set: {
            name: plan.name,
            price: plan.price,
            interval: plan.interval,
            maxAssessments: plan.maxAssessments,
            maxJournalEntries: plan.maxJournalEntries,
            features: plan.features
          }
        });
    }
  }

  static async getAllPlans(): Promise<SubscriptionPlan[]> {
    return await db.select().from(subscriptionPlans);
  }

  static async getUserUsage(userId: string): Promise<{
    journalEntriesUsed: number;
    assessmentsUsed: number;
    month: number;
    year: number;
  } | null> {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();

    // Get actual counts from database for accuracy
    const [journalCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(journalEntries)
      .where(
        and(
          eq(journalEntries.userId, userId),
          sql`EXTRACT(MONTH FROM ${journalEntries.createdAt}) = ${month}`,
          sql`EXTRACT(YEAR FROM ${journalEntries.createdAt}) = ${year}`
        )
      );

    const [assessmentCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(shadowIntegrationAssessments)
      .where(eq(shadowIntegrationAssessments.userId, userId));

    return {
      journalEntriesUsed: journalCount?.count || 0,
      assessmentsUsed: assessmentCount?.count || 0,
      month,
      year
    };
  }

  // Removed unreliable increment methods - now using real-time database counts

  static async canCreateJournalEntry(userId: string): Promise<{ allowed: boolean; reason?: string }> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user) return { allowed: false, reason: "User not found" };

    // Check if user has active subscription
    const hasActiveSubscription = user.subscriptionStatus === 'active' && (user.subscriptionPlan === 'monthly' || user.subscriptionPlan === 'yearly');
    
    if (!hasActiveSubscription) {
      // Get real-time count directly for strict enforcement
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
        return { 
          allowed: false, 
          reason: "You've reached your monthly limit of 5 journal entries. Upgrade to continue." 
        };
      }
    }

    return { allowed: true };
  }

  static async canCreateAssessment(userId: string): Promise<{ allowed: boolean; reason?: string }> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user) return { allowed: false, reason: "User not found" };

    // Check if user has active subscription
    const hasActiveSubscription = user.subscriptionStatus === 'active' && (user.subscriptionPlan === 'monthly' || user.subscriptionPlan === 'yearly');
    
    if (!hasActiveSubscription) {
      // Get actual assessment count from database
      const [assessmentCount] = await db
        .select({ count: sql<number>`count(*)` })
        .from(assessments)
        .where(eq(assessments.userId, userId));
      
      const totalUsed = assessmentCount?.count || 0;
      
      if (totalUsed >= 1) {
        return { 
          allowed: false, 
          reason: "You've reached your limit of 1 assessment. Upgrade to unlock unlimited assessments." 
        };
      }
    }

    return { allowed: true };
  }

  static async createStripeCustomer(user: User): Promise<string> {
    if (!stripe) throw new Error('Stripe not configured');
    const customer = await stripe.customers.create({
      email: user.email || undefined,
      name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || undefined,
      metadata: {
        userId: user.id
      }
    });

    // Update user with Stripe customer ID
    await db.update(users)
      .set({ stripeCustomerId: customer.id })
      .where(eq(users.id, user.id));

    return customer.id;
  }

  static async createSubscription(userId: string, planId: string): Promise<{ clientSecret: string; subscriptionId: string }> {
    try {
      const [user] = await db.select().from(users).where(eq(users.id, userId));
      if (!user) throw new Error("User not found");

      const [plan] = await db.select().from(subscriptionPlans).where(eq(subscriptionPlans.id, planId));
      if (!plan || plan.price === 0) throw new Error("Invalid plan");

      // Check for existing active subscription
      if (user.stripeSubscriptionId && user.subscriptionStatus === 'active') {
        console.log(`User ${userId} already has active subscription: ${user.stripeSubscriptionId}`);
        
        // If trying to subscribe to the same plan, return friendly error
        if (user.subscriptionPlan === planId) {
          throw new Error(`You already have an active ${plan.name} subscription. You can manage it from your settings.`);
        }

        // If different plan, cancel existing subscription first
        console.log(`Canceling existing subscription ${user.stripeSubscriptionId} before creating new one`);
        if (!stripe) throw new Error('Stripe not configured');
        
        try {
          await stripe.subscriptions.cancel(user.stripeSubscriptionId);
          console.log(`Successfully canceled subscription ${user.stripeSubscriptionId}`);
        } catch (cancelError: any) {
          console.error(`Failed to cancel existing subscription: ${cancelError.message}`);
          // Continue with new subscription creation even if cancellation fails
        }
      }

      // Get or create Stripe customer
      let customerId = user.stripeCustomerId;
      if (!customerId) {
        customerId = await this.createStripeCustomer(user);
      }

      // Create Stripe price if it doesn't exist
      console.log(`Creating subscription for plan: ${plan.name} (${planId})`);
      const priceId = await this.getOrCreateStripePrice(plan);
      console.log(`Using Stripe price ID: ${priceId}`);

      // Create subscription
      if (!stripe) throw new Error('Stripe not configured');
      console.log(`Creating new subscription for user ${userId}, plan: ${planId}`);
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
        payment_behavior: 'default_incomplete',
        payment_settings: { save_default_payment_method: 'on_subscription' },
        expand: ['latest_invoice.payment_intent'],
        metadata: {
          userId: userId,
          planId: planId,
          previousSubscription: user.stripeSubscriptionId || 'none'
        }
      });

      console.log(`New subscription created: ${subscription.id}`);

      // Update user subscription info
      await db.update(users)
        .set({
          stripeSubscriptionId: subscription.id,
          subscriptionPlan: planId,
          subscriptionStatus: subscription.status,
          subscriptionEndsAt: new Date(subscription.current_period_end * 1000)
        })
        .where(eq(users.id, userId));

      console.log(`Database updated for user ${userId} with new subscription ${subscription.id}`);

      const invoice = subscription.latest_invoice as Stripe.Invoice;
      const paymentIntent = invoice.payment_intent as Stripe.PaymentIntent;

      return {
        clientSecret: paymentIntent.client_secret!,
        subscriptionId: subscription.id
      };
    } catch (error: any) {
      console.error('Error creating subscription:', error);
      throw new Error(`Failed to create subscription: ${error.message}`);
    }
  }

  static async getOrCreateStripePrice(plan: SubscriptionPlan): Promise<string> {
    if (!stripe) throw new Error('Stripe not configured');
    try {
      // First, try to find existing prices for this plan
      const prices = await stripe.prices.list({
        active: true,
        limit: 100 // Get more results to search through
      });

      // Look for a price that matches our plan criteria
      const existingPrice = prices.data.find(price => {
        const product = price.product as any;
        const productName = typeof product === 'string' ? product : product.name;
        return (
          price.unit_amount === plan.price &&
          price.currency === 'usd' &&
          (price.recurring?.interval === plan.interval || (!price.recurring && !plan.interval)) &&
          (productName?.toLowerCase().includes(plan.name.toLowerCase()) || productName?.toLowerCase().includes(plan.id))
        );
      });

      if (existingPrice) {
        return existingPrice.id;
      }

      // Create product with a unique name to avoid conflicts
      let product;
      try {
        if (!stripe) throw new Error('Stripe not configured');
        product = await stripe.products.create({
          name: `ShadowPath ${plan.name}`,
          description: `ShadowPath ${plan.name} Plan - ${plan.features?.slice(0, 2).join(', ')}`,
          metadata: {
            planId: plan.id
          }
        });
      } catch (error: any) {
        // If product creation fails, try to find existing product
        if (!stripe) throw new Error('Stripe not configured');
        const products = await stripe.products.list({ active: true, limit: 100 });
        const existingProduct = products.data.find(p => 
          p.name.includes(plan.name) || p.metadata?.planId === plan.id
        );
        
        if (existingProduct) {
          product = existingProduct;
        } else {
          throw error;
        }
      }

      // Create price
      const priceData: any = {
        product: product.id,
        unit_amount: plan.price,
        currency: 'usd',
        metadata: {
          planId: plan.id
        }
      };

      if (plan.interval) {
        priceData.recurring = { interval: plan.interval as 'month' | 'year' };
      }

      if (!stripe) throw new Error('Stripe not configured');
      const price = await stripe.prices.create(priceData);
      return price.id;

    } catch (error: any) {
      console.error(`Error creating/finding Stripe price for plan ${plan.id}:`, error);
      throw new Error(`Failed to setup pricing for ${plan.name} plan: ${error.message}`);
    }
  }

  static async cancelSubscription(userId: string): Promise<void> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));
    if (!user || !user.stripeSubscriptionId) {
      throw new Error("No active subscription found");
    }

    if (!stripe) throw new Error('Stripe not configured');
    await stripe.subscriptions.cancel(user.stripeSubscriptionId);

    await db.update(users)
      .set({
        subscriptionStatus: 'canceled',
        subscriptionPlan: 'free'
      })
      .where(eq(users.id, userId));
  }

  static async handleStripeWebhook(event: Stripe.Event): Promise<void> {
    console.log(`Processing Stripe webhook: ${event.type}`);
    
    switch (event.type) {
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        console.log(`Updating subscription ${subscription.id} status: ${subscription.status}`);
        await this.updateUserSubscriptionFromStripe(subscription);
        break;
      }
      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        console.log(`Payment succeeded for invoice ${invoice.id}, subscription: ${invoice.subscription}`);
        if (invoice.subscription && stripe) {
          const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string);
          console.log(`Retrieved subscription ${subscription.id} with status: ${subscription.status}`);
          await this.updateUserSubscriptionFromStripe(subscription);
        }
        break;
      }
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log(`Payment intent succeeded: ${paymentIntent.id}`);
        // Handle one-time payments or subscription setup
        if (paymentIntent.metadata?.subscription_id) {
          const subscription = await stripe!.subscriptions.retrieve(paymentIntent.metadata.subscription_id);
          console.log(`Updating subscription from payment intent: ${subscription.id} status: ${subscription.status}`);
          await this.updateUserSubscriptionFromStripe(subscription);
        }
        break;
      }
      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        if (invoice.subscription) {
          const [user] = await db.select().from(users)
            .where(eq(users.stripeSubscriptionId, invoice.subscription as string));
          
          if (user) {
            await db.update(users)
              .set({ subscriptionStatus: 'past_due' })
              .where(eq(users.id, user.id));
          }
        }
        break;
      }
    }
  }

  static async updateUserSubscriptionFromStripe(subscription: Stripe.Subscription): Promise<void> {
    console.log(`Updating subscription ${subscription.id} in database`);
    
    // First, try to find user by stripeSubscriptionId
    let [user] = await db.select().from(users)
      .where(eq(users.stripeSubscriptionId, subscription.id));

    // If not found, try to find by customer ID from subscription
    if (!user && subscription.customer) {
      const customerId = typeof subscription.customer === 'string' 
        ? subscription.customer 
        : subscription.customer.id;
      
      console.log(`User not found by subscription ID, trying customer ID: ${customerId}`);
      [user] = await db.select().from(users)
        .where(eq(users.stripeCustomerId, customerId));
    }

    // If still not found, try to find by metadata userId if available
    if (!user && subscription.metadata?.userId) {
      console.log(`Trying to find user by metadata userId: ${subscription.metadata.userId}`);
      [user] = await db.select().from(users)
        .where(eq(users.id, subscription.metadata.userId));
    }

    if (!user) {
      console.error(`No user found for subscription ${subscription.id}`);
      return;
    }

    console.log(`Found user ${user.id} for subscription ${subscription.id}`);

    // Determine plan ID from subscription items
    const planId = subscription.status === 'active' 
      ? this.getPlanIdFromSubscription(subscription)
      : 'free';

    console.log(`Updating user ${user.id} - Plan: ${planId}, Status: ${subscription.status}`);

    await db.update(users)
      .set({
        stripeSubscriptionId: subscription.id, // Ensure we update the subscription ID
        subscriptionPlan: planId,
        subscriptionStatus: subscription.status,
        subscriptionEndsAt: new Date(subscription.current_period_end * 1000)
      })
      .where(eq(users.id, user.id));

    console.log(`Successfully updated user ${user.id} subscription status to ${subscription.status}`);
    
    // Verify the update worked
    const [updatedUser] = await db.select().from(users).where(eq(users.id, user.id));
    console.log(`Verification - User ${user.id} now has plan: ${updatedUser?.subscriptionPlan}, status: ${updatedUser?.subscriptionStatus}`);
  }

  static getPlanIdFromSubscription(subscription: Stripe.Subscription): string {
    const item = subscription.items.data[0];
    if (!item) return 'free';

    // Check metadata first
    if (item.price.metadata?.planId) {
      return item.price.metadata.planId;
    }

    // Fall back to checking product info
    const product = item.price.product;
    const productName = typeof product === 'string' ? product : product.name || '';
    
    if (productName.toLowerCase().includes('transformer') || item.price.recurring?.interval === 'month') {
      return 'monthly';
    }
    if (productName.toLowerCase().includes('master') || item.price.recurring?.interval === 'year') {
      return 'yearly';
    }
    
    return 'free';
  }

  static async getUserFeatureAccess(userId: string): Promise<{
    canCreateJournalEntry: boolean;
    canTakeAssessment: boolean;
    journalEntriesRemaining: number | null;
    assessmentsRemaining: number | null;
    planName: string;
    needsUpgrade: boolean;
  }> {
    const [user] = await db.select().from(users).where(eq(users.id, userId));

    // If user not found yet (race condition during first login), return default free access
    if (!user) {
      return {
        canCreateJournalEntry: true,
        canTakeAssessment: true,
        journalEntriesRemaining: 5,
        assessmentsRemaining: 1,
        planName: 'Explorer (Free)',
        needsUpgrade: false
      };
    }

    const plan = user.subscriptionPlan || 'free';
    const currentUsage = await this.getUserUsage(userId);

    // If subscription is not active or payment incomplete, treat as free user regardless of plan
    const isActiveSubscription = user.subscriptionStatus === 'active' && (plan === 'monthly' || plan === 'yearly');
    
    if (!isActiveSubscription) {
      const journalUsed = currentUsage?.journalEntriesUsed || 0;
      const assessmentsUsed = currentUsage?.assessmentsUsed || 0;

      return {
        canCreateJournalEntry: journalUsed < 5,
        canTakeAssessment: assessmentsUsed < 1,
        journalEntriesRemaining: Math.max(0, 5 - journalUsed),
        assessmentsRemaining: Math.max(0, 1 - assessmentsUsed),
        planName: 'Explorer (Free)',
        needsUpgrade: journalUsed >= 5 || assessmentsUsed >= 1
      };
    }

    // Only active paid plans have unlimited access
    return {
      canCreateJournalEntry: true,
      canTakeAssessment: true,
      journalEntriesRemaining: null,
      assessmentsRemaining: null,
      planName: plan === 'monthly' ? 'Transformer' : 'Master',
      needsUpgrade: false
    };
  }

  static async getUserUsageStats(userId: string): Promise<{
    journalEntriesUsed: number;
    assessmentsUsed: number;
    month: number;
    year: number;
  }> {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();

    const usage = await this.getUserUsage(userId);
    
    return {
      journalEntriesUsed: usage?.journalEntriesUsed || 0,
      assessmentsUsed: usage?.assessmentsUsed || 0,
      month,
      year
    };
  }
}