import { initializeApp } from 'firebase/app';
import { getAnalytics, logEvent, Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_KEY,
  authDomain: "psychjournal-testing.firebaseapp.com",
  projectId: "psychjournal-testing",
  storageBucket: "psychjournal-testing.firebasestorage.app",
  messagingSenderId: "616740837205",
  appId: "1:616740837205:web:01ac2e770ae8886d5b01dc",
  measurementId: "G-ZMRCKYBYC4"
};

console.log('Firebase Config Check:', {
  hasApiKey: !!import.meta.env.VITE_FIREBASE_KEY,
  apiKeyPrefix: import.meta.env.VITE_FIREBASE_KEY?.substring(0, 10)
});

// Initialize Firebase
let analytics: Analytics | null = null;
let app: any = null;

export const initializeFirebase = () => {
  try {
    if (typeof window !== 'undefined' && import.meta.env.VITE_FIREBASE_KEY) {
      if (!app) {
        app = initializeApp(firebaseConfig);
      }
      if (!analytics) {
        analytics = getAnalytics(app);
      }
      console.log('Firebase Analytics initialized successfully');
      return analytics;
    } else {
      console.warn('Firebase Analytics not initialized: missing API key or running server-side');
      return null;
    }
  } catch (error) {
    console.error('Error initializing Firebase Analytics:', error);
    return null;
  }
};

// Track page views with production-level detail
export const trackPageView = (eventName: string, additionalParams?: Record<string, any>) => {
  // Ensure analytics is initialized
  if (!analytics) {
    analytics = initializeFirebase();
  }
  
  if (analytics) {
    try {
      // Use the event name directly (already includes _opened suffix)
      logEvent(analytics, eventName, {
        page_title: document.title,
        timestamp: new Date().toISOString(),
        user_agent: navigator.userAgent,
        screen_resolution: `${window.screen.width}x${window.screen.height}`,
        viewport_size: `${window.innerWidth}x${window.innerHeight}`,
        ...additionalParams
      });
      console.log(`✅ Firebase Analytics Event Sent: ${eventName}`, additionalParams);
    } catch (error) {
      console.error('Error sending Firebase Analytics event:', error);
    }
  } else {
    console.warn('❌ Firebase Analytics not available for event:', eventName);
  }
};

// Track custom events
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (!analytics) {
    analytics = initializeFirebase();
  }
  
  if (analytics) {
    try {
      logEvent(analytics, eventName, {
        timestamp: new Date().toISOString(),
        ...parameters
      });
      console.log(`✅ Firebase Custom Event Sent: ${eventName}`, parameters);
    } catch (error) {
      console.error('Error sending Firebase custom event:', error);
    }
  }
};

// Track user actions
export const trackUserAction = (action: string, category?: string, label?: string, value?: number) => {
  if (!analytics) {
    analytics = initializeFirebase();
  }
  
  if (analytics) {
    try {
      logEvent(analytics, action, {
        event_category: category,
        event_label: label,
        value: value,
        timestamp: new Date().toISOString()
      });
      console.log(`✅ Firebase User Action: ${action}`);
    } catch (error) {
      console.error('Error tracking user action:', error);
    }
  }
};

// Track authentication events
export const trackAuth = (action: 'login' | 'logout' | 'signup', method?: string) => {
  if (!analytics) {
    analytics = initializeFirebase();
  }
  
  if (analytics) {
    try {
      logEvent(analytics, action, {
        method: method || 'clerk',
        timestamp: new Date().toISOString()
      });
      console.log(`✅ Firebase Auth Event: ${action}`);
    } catch (error) {
      console.error('Error tracking auth event:', error);
    }
  }
};

// Track subscription events
export const trackSubscription = (action: string, planId?: string, amount?: number) => {
  if (!analytics) {
    analytics = initializeFirebase();
  }
  
  if (analytics) {
    try {
      logEvent(analytics, `subscription_${action}`, {
        plan_id: planId,
        currency: 'USD',
        value: amount,
        timestamp: new Date().toISOString()
      });
      console.log(`✅ Firebase Subscription Event: subscription_${action}`);
    } catch (error) {
      console.error('Error tracking subscription event:', error);
    }
  }
};

// Track journal events
export const trackJournal = (action: string, emotion?: string, intensity?: number) => {
  if (!analytics) {
    analytics = initializeFirebase();
  }
  
  if (analytics) {
    try {
      logEvent(analytics, `journal_${action}`, {
        emotion: emotion,
        intensity: intensity,
        timestamp: new Date().toISOString()
      });
      console.log(`✅ Firebase Journal Event: journal_${action}`);
    } catch (error) {
      console.error('Error tracking journal event:', error);
    }
  }
};

// Track assessment events
export const trackAssessment = (action: string, assessmentType?: string, score?: number) => {
  if (!analytics) {
    analytics = initializeFirebase();
  }
  
  if (analytics) {
    try {
      logEvent(analytics, `assessment_${action}`, {
        assessment_type: assessmentType,
        score: score,
        timestamp: new Date().toISOString()
      });
      console.log(`✅ Firebase Assessment Event: assessment_${action}`);
    } catch (error) {
      console.error('Error tracking assessment event:', error);
    }
  }
};

export { analytics };