import { SignIn } from "@clerk/clerk-react";
import { Logo } from "@/components/logo";
import { useEffect, useState } from "react";
import { trackAuth } from "@/lib/firebase";

export default function SignInPage() {
  const [redirectUrl, setRedirectUrl] = useState("/dashboard");

  useEffect(() => {
    // Check for redirect_url in URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const redirectParam = urlParams.get('redirect_url');
    
    if (redirectParam) {
      setRedirectUrl(decodeURIComponent(redirectParam));
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <div className="w-full max-w-md flex flex-col items-center">
        <div className="mb-8">
          <Logo size="lg" />
        </div>
        <div className="text-center mb-8 w-full">
          <h1 className="text-3xl font-bold gradient-text mb-2">Welcome Back</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">Continue your shadow work journey</p>
        </div>
        <SignIn 
          routing="path" 
          path="/sign-in" 
          fallbackRedirectUrl={redirectUrl}
          afterSignInUrl={redirectUrl}
          signUpUrl="/sign-up"
        />
      </div>
    </div>
  );
}