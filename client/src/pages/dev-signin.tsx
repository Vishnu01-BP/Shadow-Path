import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function DevSignIn() {
  const [email, setEmail] = useState("");
  const [, setLocation] = useLocation();

  const handleDevSignIn = () => {
    // For development purposes - simulate sign in
    if (email) {
      // Create a temporary user session for development
      localStorage.setItem('dev-user', JSON.stringify({
        id: 'dev-user-123',
        email: email,
        firstName: 'Dev',
        lastName: 'User'
      }));
      setLocation("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl gradient-text">Development Sign In</CardTitle>
          <p className="text-slate-600 dark:text-slate-400">
            Temporary development access while fixing Clerk authentication
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full"
            />
          </div>
          <Button 
            onClick={handleDevSignIn}
            className="w-full bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800"
            disabled={!email}
          >
            Continue to App
          </Button>
          <div className="text-center text-sm text-slate-500">
            <p>This is a temporary development sign-in.</p>
            <p>Once Clerk is configured properly, this will be removed.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}