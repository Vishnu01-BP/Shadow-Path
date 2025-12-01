import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useSubscriptionUsage, useFeatureLimits } from "@/hooks/useSubscription";
import { Crown, Calendar, TrendingUp, AlertCircle } from "lucide-react";
import { format, differenceInDays } from "date-fns";
import { apiRequest } from "@/lib/queryClient";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function SubscriptionStatus() {
  const { data: subscriptionData, isLoading } = useSubscriptionUsage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Billing portal feature removed per user request

  const cancelSubscriptionMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/subscription/cancel");
      if (!response.ok) throw new Error("Failed to cancel subscription");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Subscription Cancelled",
        description: "Your subscription has been cancelled. You'll retain access until the end of your billing period.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/subscription/usage"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to cancel subscription. Please try again.",
        variant: "destructive"
      });
    }
  });

  const retryPaymentMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/subscription/retry-payment");
      if (!response.ok) throw new Error("Failed to retry payment");
      return response.json();
    },
    onSuccess: (data) => {
      if (data.clientSecret) {
        window.location.href = `/subscribe?retry=${data.clientSecret}`;
      }
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to retry payment. Please try again or contact support.",
        variant: "destructive"
      });
    }
  });

  // Use feature limits with safe defaults
  const featureLimits = useFeatureLimits(
    subscriptionData?.subscriptionPlan || 'free', 
    subscriptionData?.usage || null
  );

  // EARLY RETURNS ONLY AFTER ALL HOOKS ARE DECLARED
  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-8">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </CardContent>
      </Card>
    );
  }

  if (!subscriptionData) {
    return (
      <Card>
        <CardContent className="text-center p-8">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Unable to load subscription data</p>
        </CardContent>
      </Card>
    );
  }

  const { subscriptionPlan, subscriptionStatus, usage } = subscriptionData;

  const getPlanInfo = (plan: string) => {
    switch (plan) {
      case 'monthly':
        return { name: 'Transformer', price: '$10/month', color: 'bg-blue-500' };
      case 'yearly':
        return { name: 'Master', price: '$96/year', color: 'bg-purple-500' };
      case 'free':
      default:
        return { name: 'Explorer', price: 'Free', color: 'bg-gray-500' };
    }
  };

  // For incomplete payments, treat as free user regardless of stored plan
  const effectivePlan = (subscriptionStatus === 'active' && subscriptionPlan !== 'free') ? subscriptionPlan : 'free';
  const planInfo = getPlanInfo(effectivePlan);
  const isPremium = effectivePlan !== 'free';
  const isActive = subscriptionStatus === 'active' && isPremium;
  const isIncomplete = subscriptionStatus === 'incomplete' || subscriptionStatus === 'incomplete_expired';

  const daysRemaining = subscriptionData.subscriptionEndsAt 
    ? differenceInDays(new Date(subscriptionData.subscriptionEndsAt), new Date())
    : null;

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Crown className="w-5 h-5" />
            <span>Current Plan</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${planInfo.color}`} />
              <div>
                <p className="font-semibold text-lg">{planInfo.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{planInfo.price}</p>
              </div>
            </div>
            <Badge 
              variant={isActive ? "default" : "outline"}
              className={isActive ? "bg-green-500" : ""}
            >
              {isPremium ? subscriptionStatus?.charAt(0).toUpperCase() + subscriptionStatus?.slice(1) : "Free"}
            </Badge>
          </div>

          {isPremium && isActive && subscriptionData.subscriptionEndsAt && (
            <div className="flex items-center space-x-2 text-sm">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span className="text-gray-600 dark:text-gray-400">
                Renews on:
              </span>
              <span className="font-medium">
                {format(new Date(subscriptionData.subscriptionEndsAt), 'MMM dd, yyyy')}
              </span>
            </div>
          )}

          {daysRemaining !== null && (
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {daysRemaining > 0 
                ? `${daysRemaining} days remaining`
                : daysRemaining === 0 
                ? 'Expires today'
                : 'Expired'
              }
            </div>
          )}



          {/* Action Buttons */}
          <div className="flex space-x-3">
            {isPremium && isActive && (
              <Button
                onClick={() => cancelSubscriptionMutation.mutate()}
                disabled={cancelSubscriptionMutation.isPending}
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-700"
              >
                Cancel Plan
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Usage Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Usage This Month</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {subscriptionPlan === 'free' ? (
            <>
              {/* Journal Entries */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Journal Entries</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {featureLimits.limits.journalEntries.used}/{featureLimits.limits.journalEntries.max}
                  </span>
                </div>
                <Progress value={featureLimits.journalProgress} className="h-2" />
                {featureLimits.journalProgress >= 80 && (
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    {featureLimits.journalProgress >= 100 ? 'Limit reached' : 'Approaching limit'}
                  </p>
                )}
              </div>

              {/* Assessments */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Assessments</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {featureLimits.limits.assessments.used}/{featureLimits.limits.assessments.max}
                  </span>
                </div>
                <Progress value={featureLimits.assessmentProgress} className="h-2" />
                {featureLimits.assessmentProgress >= 80 && (
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    {featureLimits.assessmentProgress >= 100 ? 'Limit reached' : 'Approaching limit'}
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="text-center py-6">
              <Crown className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
              <p className="font-medium text-lg mb-2">Unlimited Access</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Enjoy unlimited journal entries and assessments
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}