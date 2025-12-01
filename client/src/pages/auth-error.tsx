import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function AuthError() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <CardTitle className="text-xl">Authentication Required</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <p className="text-muted-foreground">
            To use ShadowPath, you need to have a first name set in your Replit profile. 
            This helps us personalize your experience.
          </p>
          
          <div className="bg-muted/50 rounded-lg p-4 text-sm">
            <p className="font-medium mb-2">How to fix this:</p>
            <ol className="text-left space-y-1 text-muted-foreground">
              <li>1. Go to your Replit profile settings</li>
              <li>2. Add your first name to your profile</li>
              <li>3. Save your changes</li>
              <li>4. Try signing in again</li>
            </ol>
          </div>
          
          <div className="flex flex-col gap-3 pt-4">
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="w-full"
            >
              Try Again
            </Button>
            <Link href="/">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}