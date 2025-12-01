import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { useSubscriptionPlans } from "@/hooks/useFeatureAccess";
import Navigation from "@/components/navigation";
import { trackSubscription } from "@/lib/firebase";
import { Check, Crown, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Subscription Toggle Component
function SubscriptionToggle({ isYearly, setIsYearly }: { isYearly: boolean; setIsYearly: (yearly: boolean) => void }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-1 rounded-2xl shadow-lg border border-purple-100 dark:border-purple-800 mb-12 relative">
      <div className="flex relative">
        {/* Animated background slider */}
        <div 
          className={`absolute top-1 bottom-1 bg-gradient-to-r rounded-xl transition-all duration-500 ease-in-out z-0 ${
            isYearly 
              ? 'from-green-100 to-green-200 dark:from-green-900/50 dark:to-green-800/50' 
              : 'from-purple-100 to-purple-200 dark:from-purple-900/50 dark:to-purple-800/50'
          }`}
          style={{ 
            width: isYearly ? 'calc(50% + 20px)' : 'calc(50% - 20px)',
            left: isYearly ? 'calc(50% - 20px)' : '4px',
            right: isYearly ? '4px' : 'auto'
          }}
        />
        
        <button 
          onClick={() => setIsYearly(false)}
          className={`px-6 py-3 text-sm font-medium transition-all duration-500 rounded-xl relative z-10 flex-1 ${
            !isYearly 
              ? 'text-purple-700 dark:text-purple-300 transform scale-105' 
              : 'text-slate-600 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400'
          }`}
        >
          Monthly
        </button>
        <button 
          onClick={() => setIsYearly(true)}
          className={`px-4 py-3 text-sm font-medium transition-all duration-500 rounded-xl relative z-10 flex-1 flex items-center justify-center gap-2 ${
            isYearly 
              ? 'text-green-700 dark:text-green-300 transform scale-105' 
              : 'text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400'
          }`}
        >
          <span className="whitespace-nowrap">Yearly</span>
          <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs rounded-full transition-all duration-300 whitespace-nowrap">
            Save 20%
          </span>
        </button>
      </div>
    </div>
  );
}

export default function Subscribe() {
  const [, setLocation] = useLocation();
  const { data: plans, isLoading } = useSubscriptionPlans();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isYearly, setIsYearly] = useState(false);
  const { toast } = useToast();

  // Get plan from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const planFromUrl = urlParams.get('plan');

  // Set initial state based on URL params
  useEffect(() => {
    if (planFromUrl === 'yearly') {
      setIsYearly(true);
    } else if (planFromUrl === 'monthly') {
      setIsYearly(false);
    }
  }, [planFromUrl]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <Navigation />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </div>
    );
  }

  const paidPlans = plans?.filter((plan: any) => plan.id !== 'free') || [];
  
  // Define plan order: Show both monthly and yearly plans
  const getDisplayPlans = () => {
    return paidPlans.filter((plan: any) => plan.id === 'monthly' || plan.id === 'yearly');
  };

  const displayPlans = getDisplayPlans();

  const handleSubscribe = (planId: string) => {
    trackSubscription('plan_selected', planId);
    if (planId === 'free') {
      setLocation('/dashboard');
    } else {
      setLocation(`/checkout?plan=${planId}`);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navigation />
      <div className="pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <Button 
              variant="ghost" 
              onClick={() => setLocation("/dashboard")}
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Choose Your Plan
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Unlock unlimited access to shadow work tools and accelerate your personal growth journey.
            </p>
          </div>



          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto justify-center">
            {displayPlans.map((plan: any) => {
              const isPopular = plan.id === 'monthly'; // Transformer (monthly) is most popular
              const isMostValued = plan.id === 'yearly'; // Master (yearly) is most valued
              const isSelected = selectedPlan === plan.id || planFromUrl === plan.id;
              
              // Set display name based on plan
              const displayName = plan.id === 'monthly' ? 'Transformer' : 
                                  plan.id === 'yearly' ? 'Master' : plan.name;
              
              return (
                <div key={plan.id} className={`relative ${(isPopular || isMostValued) ? 'pt-6' : 'pt-2'} transition-all duration-500`}>
                  {isPopular && (
                    <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-purple-500 z-10 animate-pulse">
                      Most Popular
                    </Badge>
                  )}
                  {isMostValued && (
                    <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 bg-green-500 z-10 animate-pulse">
                      Save $24 • Best Value!
                    </Badge>
                  )}
                  
                  <Card 
                    className={`cursor-pointer transition-all duration-500 hover:scale-105 flex flex-col h-full ${
                      isPopular ? 'ring-2 ring-purple-500 shadow-lg scale-105' : 
                      isMostValued ? 'ring-2 ring-green-500 shadow-lg scale-105 border-green-200 dark:border-green-800' : ''
                    } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    <CardHeader className="text-center pb-4 pt-6">
                    <div className="flex items-center justify-center mb-4">
                      <Crown className="w-8 h-8 text-purple-600" />
                    </div>
                    <CardTitle className="text-2xl">{displayName}</CardTitle>
                    <div className="flex items-baseline justify-center space-x-1 mt-4">
                      <span className="text-4xl font-bold">
                        ${(plan.price / 100).toFixed(0)}
                      </span>
                      <span className="text-gray-500">
                        /{plan.interval}
                      </span>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6 flex-1 flex flex-col">
                    <ul className="space-y-4 flex-1">
                      {plan.features?.map((feature: string, index: number) => (
                        <li key={index} className="flex items-center space-x-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      onClick={() => handleSubscribe(plan.id)}
                      className={`w-full py-3 text-lg mt-auto ${
                        isPopular 
                          ? 'bg-purple-600 hover:bg-purple-700' 
                          : plan.id === 'yearly' 
                            ? 'bg-green-600 hover:bg-green-700'
                            : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                      size="lg"
                    >
                      Subscribe to {displayName}
                    </Button>
                  </CardContent>
                </Card>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12 text-gray-600 dark:text-gray-400">
            <p className="mb-4">All plans include:</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <span>✓ AI insights & analysis</span>
              <span>✓ Progress tracking</span>
              <span>✓ Data export</span>
              <span>✓ Premium support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}