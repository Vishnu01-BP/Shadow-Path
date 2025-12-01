import SubscriptionStatus from "./SubscriptionStatus";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSubscriptionPlans } from "@/hooks/useFeatureAccess";
import { useSubscriptionUsage } from "@/hooks/useSubscription";
import { Crown, Check, Star } from "lucide-react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function SubscriptionManagement() {
  const { data: plans, isLoading } = useSubscriptionPlans();
  const { data: subscriptionData } = useSubscriptionUsage();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
        <div className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
      </div>
    );
  }

  const hasActiveSubscription = subscriptionData?.subscriptionPlan !== 'free' && 
                                subscriptionData?.subscriptionStatus === 'active';

  const handleUpgrade = (planId: string) => {
    if (hasActiveSubscription && subscriptionData?.subscriptionPlan === planId) {
      // User clicked their current plan - show info toast
      const currentPlanName = subscriptionData?.subscriptionPlan === 'monthly' ? 'Transformer' : 'Master';
      toast({
        title: "Current Plan",
        description: `You already have an active ${currentPlanName} subscription.`,
        variant: "default",
      });
      return;
    }
    
    if (hasActiveSubscription && subscriptionData?.subscriptionPlan !== planId) {
      // User clicked a different plan - redirect to subscribe page for plan switching
      setLocation('/subscribe');
      return;
    }
    
    // User has no active subscription - proceed with normal upgrade flow
    setLocation(`/subscribe?plan=${planId}`);
  };

  return (
    <div className="space-y-6">
      {/* Current Subscription Status */}
      <SubscriptionStatus />
      
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold gradient-text">Available Plans</h2>
        <p className="text-muted-foreground">
          Upgrade or change your subscription plan
        </p>
      </div>

      {/* Available Plans */}
      <div className="grid gap-6 md:grid-cols-3">
        {plans?.map((plan: any) => (
          <Card key={plan.id} className={`relative ${plan.id === 'yearly' ? 'border-purple-200 dark:border-purple-800' : ''}`}>
            {plan.id === 'yearly' && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-purple-600 text-white">
                  Most Popular
                </Badge>
              </div>
            )}
            
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2">
                <Crown className="w-5 h-5" />
                <span>{plan.name}</span>
              </CardTitle>
              <div className="text-3xl font-bold">
                {plan.price === 0 ? 'Free' : `$${plan.price / 100}`}
                {plan.interval && <span className="text-sm font-normal text-muted-foreground">/{plan.interval}</span>}
              </div>
              {plan.id === 'yearly' && (
                <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                  Save $24/year
                </p>
              )}
            </CardHeader>
            
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {plan.features?.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {plan.id !== 'free' && (
                <Button 
                  onClick={() => handleUpgrade(plan.id)}
                  className="w-full"
                  variant={plan.id === 'yearly' ? 'default' : 'outline'}
                >
                  {hasActiveSubscription ? (
                    subscriptionData?.subscriptionPlan === plan.id ? 'Current Plan' : `Switch to ${plan.name}`
                  ) : (
                    `Choose ${plan.name}`
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}