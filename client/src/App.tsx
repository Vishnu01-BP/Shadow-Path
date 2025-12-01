import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { FeatureAccessProvider } from "@/components/FeatureAccessProvider";
import { NavigationGuardProvider } from "@/contexts/NavigationGuardContext";
import { Navigation } from "@/components/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import Landing from "@/pages/landing";
import AssessmentResults from "@/pages/assessment-results";
import ShadowAssessment from "@/pages/shadow-assessment";
import Dashboard from "@/pages/dashboard";
import Journal from "@/pages/journal";
import Write from "@/pages/write";
import ViewEntry from "@/pages/view-entry";
import Entries from "@/pages/entries";
import Settings from "@/pages/settings";
import Academy from "@/pages/academy";
import AuthError from "@/pages/auth-error";
import CompleteProfile from "@/pages/complete-profile";
import SignInPage from "@/pages/sign-in";
import SignUpPage from "@/pages/sign-up";
import SignupLandingPage from "@/pages/signup-landing";
import Subscribe from "@/pages/subscribe";
import Checkout from "@/pages/checkout";
import PaymentSuccess from "@/components/PaymentSuccess";
import PaymentError from "@/components/PaymentError";

import NotFound from "@/pages/not-found";
import PrivacyPage from "@/pages/privacy";
import TermsPage from "@/pages/terms";
import { usePageTracking } from "@/hooks/useAnalytics";
import { useAnalytics } from "@/hooks/use-analytics";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();
  
  // Track page views automatically for all routes
  usePageTracking(); // Firebase Analytics
  useAnalytics(); // Google Analytics
  
  // Assessment is now optional - users can access dashboard without completing it

  // Show loading while checking authentication or user data
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-8 h-8 border-4 border-mystical-200 border-t-mystical-600 rounded-full animate-spin"></div>
          <div className="text-mystical-600 dark:text-mystical-400">Loading...</div>
        </div>
      </div>
    );
  }

  // If not authenticated, show public routes
  if (!isAuthenticated) {
    return (
      <>
        <Switch>
          <Route path="/sign-in" component={SignInPage} />
          <Route path="/sign-in/*" component={SignInPage} />
          <Route path="/sign-up" component={SignUpPage} />
          <Route path="/sign-up/*" component={SignUpPage} />
          <Route path="/landing/signup" component={SignupLandingPage} />
          <Route path="/landing/signup/*" component={SignupLandingPage} />
          <Route path="/privacy" component={PrivacyPage} />
          <Route path="/terms" component={TermsPage} />
          <Route path="/">
            <Navigation />
            <Landing />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </>
    );
  }

  // If authenticated but no user data yet, show loading
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-8 h-8 border-4 border-mystical-200 border-t-mystical-600 rounded-full animate-spin"></div>
          <div className="text-mystical-600 dark:text-mystical-400">Setting up your account...</div>
        </div>
      </div>
    );
  }

  // Check if user needs to complete profile (missing name)
  const needsProfileCompletion = !user.firstName || user.firstName.trim() === "";
  
  // If needs profile completion, show profile completion flow
  if (needsProfileCompletion) {
    return (
      <>
        <Switch>
          <Route path="/complete-profile" component={CompleteProfile} />
          <Route path="*" component={CompleteProfile} />
        </Switch>
      </>
    );
  }

  // Users now have full access after profile completion (assessment is optional)
  return (
    <>
      <Navigation />
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/assessment-results" component={AssessmentResults} />
        <Route path="/journal" component={Journal} />
        <Route path="/write" component={Write} />
        <Route path="/view-entry" component={ViewEntry} />
        <Route path="/entries" component={Entries} />
        <Route path="/academy" component={Academy} />
        <Route path="/shadow-assessment" component={ShadowAssessment} />
        <Route path="/settings" component={Settings} />
        <Route path="/subscribe" component={Subscribe} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/payment/success" component={PaymentSuccess} />
        <Route path="/payment/error" component={PaymentError} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="shadowpath-ui-theme">
        <FeatureAccessProvider>
          <NavigationGuardProvider>
            <TooltipProvider>
              <Toaster />
              <Router />
            </TooltipProvider>
          </NavigationGuardProvider>
        </FeatureAccessProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
