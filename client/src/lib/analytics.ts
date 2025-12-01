// Define the gtag function globally
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Track page views - useful for single-page applications
export const trackPageView = (url: string) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('config', 'G-CH1ZY6HD4V', {
    page_path: url
  });
};

// Track events
export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number
) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};

// Predefined event tracking functions for common actions
export const trackJournalEntry = (action: 'created' | 'viewed' | 'deleted') => {
  trackEvent('journal_entry', 'journaling', action);
};

export const trackAssessment = (action: 'started' | 'completed' | 'viewed_results') => {
  trackEvent('assessment', 'psychology', action);
};

export const trackAuth = (action: 'sign_in' | 'sign_up' | 'sign_out') => {
  trackEvent('auth', 'user', action);
};

export const trackSubscription = (action: 'upgraded' | 'cancelled' | 'billing_portal') => {
  trackEvent('subscription', 'monetization', action);
};

export const trackNavigation = (page: string) => {
  trackEvent('navigation', 'user_flow', page);
};