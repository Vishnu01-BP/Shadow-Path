import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { trackPageView, trackEvent, initializeFirebase } from '@/lib/firebase';

// Hook to automatically track page views with production-level analytics
export const usePageTracking = () => {
  const [location] = useLocation();
  
  useEffect(() => {
    // Ensure Firebase is initialized
    initializeFirebase();
  }, []);

  useEffect(() => {
    // Map routes to readable page names for analytics
    const getPageEventName = (path: string): string => {
      switch (path) {
        case '/':
          return 'landing_page_opened';
        case '/dashboard':
          return 'dashboard_page_opened';
        case '/sign-in':
          return 'login_page_opened';
        case '/sign-up':
          return 'signup_page_opened';
        case '/entries':
          return 'journal_page_opened';
        case '/write':
          return 'journal_create_page_opened';
        case '/shadow-assessment':
          return 'assessment_page_opened';
        case '/subscribe':
          return 'subscription_page_opened';
        case '/checkout':
          return 'checkout_page_opened';
        case '/settings':
          return 'settings_page_opened';
        case '/complete-profile':
          return 'profile_completion_page_opened';
        case '/academy':
          return 'academy_page_opened';
        case '/assessment-results':
          return 'assessment_results_page_opened';
        case '/privacy':
          return 'privacy_page_opened';
        case '/terms':
          return 'terms_page_opened';
        case '/payment/success':
          return 'payment_success_page_opened';
        case '/payment/error':
          return 'payment_error_page_opened';
        default:
          // Handle dynamic routes
          if (path.startsWith('/view-entry')) {
            return 'journal_entry_page_opened';
          }
          return 'unknown_page_opened';
      }
    };

    const eventName = getPageEventName(location);
    trackPageView(eventName, { 
      page_path: location,
      page_title: document.title,
      timestamp: new Date().toISOString()
    });
    
    console.log(`Analytics: ${eventName}`, { path: location });
  }, [location]);
};

// Hook for manual event tracking with common patterns
export const useEventTracking = () => {
  return {
    trackPageView,
    trackButtonClick: (buttonName: string, context?: string) => {
      trackEvent('button_clicked', { 
        button_name: buttonName, 
        context: context 
      });
    },
    trackFormSubmission: (formName: string, success: boolean) => {
      trackEvent('form_submitted', { 
        form_name: formName, 
        success: success 
      });
    },
    trackFeatureUsage: (featureName: string, details?: Record<string, any>) => {
      trackEvent('feature_used', { 
        feature_name: featureName, 
        ...details 
      });
    }
  };
};