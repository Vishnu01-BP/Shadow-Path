import { useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw, ArrowLeft, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

interface PaymentErrorProps {
  error?: string;
  paymentIntent?: string;
}

function PaymentErrorComponent({ error, paymentIntent }: PaymentErrorProps) {
  const [, setLocation] = useLocation();

  const getErrorMessage = (error?: string) => {
    switch (error) {
      case 'payment_failed':
        return {
          title: 'Payment Failed',
          message: 'Your payment could not be processed. Please check your payment details and try again.',
          suggestion: 'Verify your card information and try a different payment method if needed.'
        };
      case 'payment_intent_authentication_failure':
        return {
          title: 'Authentication Failed',
          message: 'Your bank declined the payment. This may be due to security restrictions.',
          suggestion: 'Contact your bank or try a different payment method.'
        };
      case 'card_declined':
        return {
          title: 'Card Declined',
          message: 'Your card was declined by your bank.',
          suggestion: 'Please contact your bank or use a different payment method.'
        };
      case 'insufficient_funds':
        return {
          title: 'Insufficient Funds',
          message: 'Your account has insufficient funds for this transaction.',
          suggestion: 'Please add funds to your account or use a different payment method.'
        };
      default:
        return {
          title: 'Payment Error',
          message: 'There was an issue processing your payment.',
          suggestion: 'Please try again or contact support if the problem persists.'
        };
    }
  };

  const errorInfo = getErrorMessage(error);

  const handleRetry = () => {
    setLocation('/subscribe');
  };

  const handleSupport = () => {
    // In a real app, this would open a support chat or email
    window.open('mailto:support@shadowpath.com?subject=Payment Issue&body=Payment Intent: ' + paymentIntent);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-red-900/20 dark:to-orange-900/20 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md">
          <CardHeader className="text-center space-y-4 pb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.6 }}
              className="flex justify-center"
            >
              <AlertTriangle className="w-16 h-16 text-red-500" />
            </motion.div>
            
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold text-red-600 dark:text-red-400">
                {errorInfo.title}
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-300">
                {errorInfo.message}
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <HelpCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-800 dark:text-amber-200">
                  <p className="font-medium mb-1">What to do next:</p>
                  <p>{errorInfo.suggestion}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleRetry}
                className="w-full flex items-center justify-center space-x-2"
                size="lg"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Try Again</span>
              </Button>
              
              <Button
                onClick={() => setLocation('/subscribe')}
                variant="outline"
                className="w-full"
                size="lg"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Plans
              </Button>
              
              <Button
                onClick={handleSupport}
                variant="ghost"
                className="w-full text-gray-600 dark:text-gray-400"
              >
                Contact Support
              </Button>
            </div>

            {paymentIntent && (
              <div className="text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Reference: {paymentIntent.slice(-8)}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

// Route wrapper component to handle URL parameters
export default function PaymentError() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split('?')[1] || '');
  const error = params.get('error') || undefined;
  const paymentIntent = params.get('payment_intent') || undefined;
  
  return <PaymentErrorComponent error={error} paymentIntent={paymentIntent} />;
}