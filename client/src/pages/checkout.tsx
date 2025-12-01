import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/navigation";

// Make sure to call `loadStripe` outside of a component's render to avoid
// recreating the `Stripe` object on every render.
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutForm = ({ planName }: { planName: string }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/dashboard?subscription=success`,
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Payment Successful",
        description: "Welcome to ShadowPath Premium!",
      });
      setLocation("/dashboard");
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing}
        className="w-full"
        size="lg"
      >
        {isProcessing ? "Processing..." : `Subscribe to ${planName}`}
      </Button>
    </form>
  );
};

export default function Checkout() {
  const [clientSecret, setClientSecret] = useState("");
  const [planName, setPlanName] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    // Get plan from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const planId = urlParams.get('plan');
    
    if (!planId || planId === 'free') {
      setLocation('/subscribe');
      return;
    }

    // Create subscription
    apiRequest("POST", "/api/subscription/create", { planId })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to create subscription');
        }
        return data;
      })
      .then((data) => {
        setClientSecret(data.clientSecret);
        setPlanName(planId === 'monthly' ? 'Transformer' : 'Master');
      })
      .catch((error) => {
        console.error('Error creating subscription:', error);
        
        let cleanMessage = error.message || "Failed to create subscription. Please try again.";
        let title = "Subscription Error";
        
        // Clean up technical error messages
        if (cleanMessage.includes('already have an active')) {
          title = "Subscription Already Active";
          // Extract just the user-friendly part of the message
          const match = cleanMessage.match(/You already have an active [^.]*\. You can manage it from your settings\./);
          if (match) {
            cleanMessage = match[0];
          } else {
            cleanMessage = "You already have an active subscription. You can manage it from your settings.";
          }
        }
        
        toast({
          title: title,
          description: cleanMessage,
          variant: "destructive",
        });
        
        setLocation('/subscribe');
      });
  }, [setLocation]);

  if (!clientSecret) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950">
        <Navigation />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" aria-label="Loading"/>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navigation />
      <div className="pt-16">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/subscribe")}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Plans
          </Button>

          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Complete Your Subscription</CardTitle>
              <p className="text-gray-600 dark:text-gray-300">
                Subscribe to {planName} and unlock unlimited access
              </p>
            </CardHeader>
            <CardContent>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm planName={planName} />
              </Elements>
            </CardContent>
          </Card>

          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Secure payment powered by Stripe</p>
            <p>Cancel anytime from your account settings</p>
          </div>
        </div>
      </div>
    </div>
  );
}