import React from "react";
import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App";
import "./index.css";
import { initializeFirebase } from "./lib/firebase";

// Environment-based Clerk key selection
// Use development credentials only when explicitly set to 'dev'
const isDev = import.meta.env.VITE_CLERK_ENV === 'dev';
const PUBLISHABLE_KEY = isDev 
  ? import.meta.env.VITE_CLERK_PUBLISHABLE_KEY_DEV || import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
  : import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

console.log('Client Environment:', isDev ? 'Development' : 'Production');
console.log('Client-side Clerk key:', PUBLISHABLE_KEY?.substring(0, 20) + '...');
if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Clerk Publishable Key");
}

// Initialize Firebase Analytics
initializeFirebase();

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ClerkProvider 
      publishableKey={PUBLISHABLE_KEY}
      afterSignOutUrl="/"
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      appearance={{
        baseTheme: undefined,
        variables: {
          colorPrimary: "#7c3aed"
        }
      }}
    >
      <App />
    </ClerkProvider>
  </React.StrictMode>
);
