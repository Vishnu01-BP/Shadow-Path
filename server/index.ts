// CRITICAL: Load environment variables first before any other imports
import { config } from "dotenv";
// Load environment files in order, with override to ensure .env values take precedence over system env
config({ path: '.env', override: true });
config({ path: '.env.local', override: true });

// Force reload of environment variables to ensure secrets override file values
console.log('Environment check - VITE_CLERK_PUBLISHABLE_KEY from process.env:', process.env.VITE_CLERK_PUBLISHABLE_KEY?.substring(0, 30) + '...');

// Environment flag to switch between dev and prod Clerk credentials
const isDev = process.env.CLERK_ENV === 'dev';

console.log('CLERK_ENV:', process.env.CLERK_ENV);
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('isDev:', isDev);

// Also set VITE_CLERK_ENV for the client
process.env.VITE_CLERK_ENV = isDev ? 'dev' : 'prod';

// Load appropriate Clerk credentials based on environment
// Force using the correct environment variable based on isDev flag
const clerkPublishableKey = isDev 
  ? (process.env.VITE_CLERK_PUBLISHABLE_KEY_DEV || process.env.VITE_CLERK_PUBLISHABLE_KEY)
  : process.env.VITE_CLERK_PUBLISHABLE_KEY;

// Additional debug to verify key selection
console.log('Raw environment values:');
console.log('process.env.VITE_CLERK_PUBLISHABLE_KEY:', process.env.VITE_CLERK_PUBLISHABLE_KEY?.substring(0, 30) + '...');
console.log('process.env.VITE_CLERK_PUBLISHABLE_KEY_DEV:', process.env.VITE_CLERK_PUBLISHABLE_KEY_DEV?.substring(0, 30) + '...');

const clerkSecretKey = isDev
  ? (process.env.CLERK_SECRET_KEY_DEV || process.env.CLERK_SECRET_KEY)
  : process.env.CLERK_SECRET_KEY;

console.log('Credential selection:');
console.log('- Using DEV credentials:', isDev);
console.log('- VITE_CLERK_PUBLISHABLE_KEY (prod):', process.env.VITE_CLERK_PUBLISHABLE_KEY?.substring(0, 30) + '...');
console.log('- VITE_CLERK_PUBLISHABLE_KEY_DEV:', process.env.VITE_CLERK_PUBLISHABLE_KEY_DEV?.substring(0, 30) + '...');
console.log('- Expected production key should start with: pk_live_');
console.log('- Selected publishable key:', clerkPublishableKey?.substring(0, 30) + '...');
console.log('- Selected secret key:', clerkSecretKey?.substring(0, 30) + '...');

// Debug current values before setting
console.log('Before setting - Current env values:');
console.log('VITE_CLERK_PUBLISHABLE_KEY:', process.env.VITE_CLERK_PUBLISHABLE_KEY?.substring(0, 20) + '...');
console.log('CLERK_SECRET_KEY:', process.env.CLERK_SECRET_KEY?.substring(0, 20) + '...');

// Set environment variables for Clerk middleware to use
process.env.VITE_CLERK_PUBLISHABLE_KEY = clerkPublishableKey;
process.env.CLERK_SECRET_KEY = clerkSecretKey;
process.env.CLERK_PUBLISHABLE_KEY = clerkPublishableKey;

// Also set Firebase key for client-side access
if (process.env.FIREBASE_KEY) {
  process.env.VITE_FIREBASE_KEY = process.env.FIREBASE_KEY;
  console.log('Firebase key set for client-side access:', process.env.FIREBASE_KEY?.substring(0, 20) + '...');
}

console.log('After setting - New env values:');
console.log('VITE_CLERK_PUBLISHABLE_KEY:', process.env.VITE_CLERK_PUBLISHABLE_KEY?.substring(0, 20) + '...');
console.log('CLERK_SECRET_KEY:', process.env.CLERK_SECRET_KEY?.substring(0, 20) + '...');
console.log('VITE_FIREBASE_KEY:', process.env.VITE_FIREBASE_KEY?.substring(0, 20) + '...');

console.log('Environment:', isDev ? 'Development' : 'Production');
console.log('Loading Clerk keys...');
console.log('VITE_CLERK_PUBLISHABLE_KEY:', clerkPublishableKey?.substring(0, 20) + '...');
console.log('CLERK_SECRET_KEY:', clerkSecretKey?.substring(0, 20) + '...');
console.log('Environment check - CLERK_SECRET_KEY loaded:', !!clerkSecretKey);
console.log('Environment check - VITE_CLERK_PUBLISHABLE_KEY loaded:', !!clerkPublishableKey);

// Now import modules that depend on environment variables
import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

// Import auth after environment variables are set
import { setupAuth } from "./clerkAuth";

const app = express();

// Configure raw body parsing for Stripe webhooks BEFORE other middleware
app.use('/api/webhooks/stripe', express.raw({ type: 'application/json' }));

// Regular JSON parsing for all other routes
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  console.log('Starting server initialization...');
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // Serve the app on configured port (default 3000 for Windows compatibility)
  // this serves both the API and the client.
  const port = parseInt(process.env.PORT || "3000", 10);
  server.listen(port, "0.0.0.0", () => {
    log(`serving on port ${port}`);
  });
})();
