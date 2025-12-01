import { SignUp } from "@clerk/clerk-react";
import { Logo } from "@/components/logo";
import { useEffect } from "react";
import { trackAuth } from "@/lib/firebase";

export default function SignUpPage() {
  useEffect(() => {
    trackAuth('signup_page_accessed', 'clerk');
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <div className="w-full max-w-md flex flex-col items-center">
        <div className="mb-8">
          <Logo size="lg" />
        </div>
        <div className="text-center mb-8 w-full">
          <h1 className="text-3xl font-bold gradient-text mb-2">Begin Your Journey</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">Discover your shadow self through AI-guided exploration</p>
        </div>
        <SignUp 
          routing="path" 
          path="/sign-up" 
          fallbackRedirectUrl="/dashboard"
          afterSignUpUrl="/dashboard"
          signInUrl="/sign-in"
        />
      </div>
    </div>
  );
}