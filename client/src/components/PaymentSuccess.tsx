import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Crown, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/queryClient";
import confetti from "canvas-confetti";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();
  const [subscriptionDetails, setSubscriptionDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Trigger confetti animation
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#8B5CF6', '#F59E0B', '#10B981']
    });

    // Fetch subscription details
    const fetchDetails = async () => {
      try {
        const response = await apiRequest("GET", "/api/subscription/usage");
        if (response.ok) {
          const data = await response.json();
          setSubscriptionDetails(data);
        }
      } catch (error) {
        console.error("Failed to fetch subscription details:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, []);

  const getPlanInfo = (plan: string) => {
    switch (plan) {
      case 'monthly':
        return {
          name: 'Transformer',
          price: '$10/month',
          features: ['Unlimited journal entries', 'Unlimited assessments', 'Priority support']
        };
      case 'yearly':
        return {
          name: 'Master',
          price: '$96/year',
          savings: 'Save $24/year',
          features: ['Everything in Transformer', 'Early access to features', 'Annual progress reports']
        };
      default:
        return null;
    }
  };

  const planInfo = subscriptionDetails ? getPlanInfo(subscriptionDetails.subscriptionPlan) : null;

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-purple-900/20 dark:to-indigo-900/20 overflow-y-auto">
      <div className="min-h-full flex items-center justify-center p-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md">
          <CardHeader className="text-center space-y-4 pb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.6 }}
              className="flex justify-center"
            >
              <div className="relative">
                <CheckCircle className="w-20 h-20 text-green-500" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-2 -right-2"
                >
                  <Sparkles className="w-8 h-8 text-yellow-500" />
                </motion.div>
              </div>
            </motion.div>
            
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold gradient-text">
                Welcome to Premium!
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Your payment was successful and your subscription is now active
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">Loading your subscription details...</p>
              </div>
            ) : planInfo ? (
              <div className="space-y-6">
                {/* Plan Details */}
                <div className="bg-gradient-to-r from-purple-100 to-indigo-100 dark:from-purple-900/30 dark:to-indigo-900/30 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Crown className="w-6 h-6 text-purple-600" />
                      <h3 className="text-xl font-semibold text-purple-900 dark:text-purple-100">
                        {planInfo.name} Plan
                      </h3>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="bg-purple-200 text-purple-800 dark:bg-purple-800 dark:text-purple-200">
                        {planInfo.price}
                      </Badge>
                      {planInfo.savings && (
                        <p className="text-sm text-green-600 dark:text-green-400 mt-1 font-medium">
                          {planInfo.savings}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid gap-2">
                    {planInfo.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-purple-800 dark:text-purple-200">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Steps */}
                <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-6">
                  <h4 className="font-semibold text-amber-900 dark:text-amber-100 mb-3">
                    🎉 You're all set! Here's what you can do now:
                  </h4>
                  <ul className="space-y-2 text-amber-800 dark:text-amber-200">
                    <li>• Create unlimited journal entries with AI-powered insights</li>
                    <li>• Take comprehensive shadow work assessments</li>
                    <li>• Access advanced analytics and progress tracking</li>
                    <li>• Get priority support whenever you need help</li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={() => setLocation('/dashboard')}
                    className="flex-1 flex items-center justify-center space-x-2"
                    size="lg"
                  >
                    <span>Start Your Journey</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => setLocation('/settings')}
                    variant="outline"
                    className="flex-1"
                    size="lg"
                  >
                    Manage Subscription
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  There was an issue loading your subscription details.
                </p>
                <Button onClick={() => setLocation('/dashboard')}>
                  Continue to Dashboard
                </Button>
              </div>
            )}
          </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}