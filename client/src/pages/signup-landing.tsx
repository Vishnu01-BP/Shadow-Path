import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { SignUp, useUser } from '@clerk/clerk-react';
import { Check, Users, Sparkles, Target, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SignupLandingPage() {
  const [, setLocation] = useLocation();
  const { isSignedIn } = useUser();

  // Redirect if already signed in
  if (isSignedIn) {
    setLocation('/dashboard');
    return null;
  }

  const benefits = [
    {
      icon: <Sparkles className="w-5 h-5" />,
      text: "Used by 10,000+ already"
    },
    {
      icon: <Target className="w-5 h-5" />,
      text: "One honest question a day"
    },
    {
      icon: <Users className="w-5 h-5" />,
      text: "No rules — just reflection, healing, and clarity"
    }
  ];

  const trustedLogos = [
    { name: "Psychology Today", width: "120px" },
    { name: "Mindfulness Apps", width: "120px" },
    { name: "Wellness Tech", width: "110px" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-mystical-50 dark:from-slate-900 dark:via-slate-800 dark:to-mystical-900">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-mystical-500 to-amber-500 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-mystical-600 to-amber-600 bg-clip-text text-transparent">
              ShadowPath
            </span>
          </Link>


        </div>
      </header>

      {/* Main Content */}
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">

            {/* Left Side - Content */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8 lg:pr-8 order-1 lg:order-1"
            >
              {/* Hero Quote - Mobile first, then desktop */}
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
                  You've carried it long enough <br />
                  <span className="bg-gradient-to-r from-mystical-600 to-amber-600 bg-clip-text text-transparent">
                    Let's unpack it.
                  </span>
                  
                </h1>

                <p className="text-xl lg:text-2xl text-red-500 font-semibold">
                  Start shadow journaling with AI —
                  discover what you've been avoiding.
                </p>
              </div>

              {/* Supporting Text - Show on mobile and desktop */}
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Why people love ShadowPath:
              </p>

              {/* Benefits List - Show on mobile and desktop */}
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                      <div className="text-mystical-500">
                        {benefit.icon}
                      </div>
                      <span className="text-lg">{benefit.text}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Mobile-only signup form section - appears after benefits on mobile */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full flex justify-center lg:hidden"
              >
                <div className="w-full max-w-md mx-auto">
                  {/* Clerk SignUp Component with header inside */}
                  <div className="signup-form-container-expanded mb-8">
                    <SignUp 
                      routing="path"
                      path="/landing/signup"
                      signInUrl="/sign-in"
                      afterSignUpUrl="/complete-profile"
                      localization={{
                        signUp: {
                          formButtonPrimary: "Start Free"
                        }
                      }}
                      appearance={{
                        elements: {
                          rootBox: "w-full",
                          card: "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 w-full shadow-lg",
                          headerTitle: "text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center block",
                          headerSubtitle: "text-slate-600 dark:text-slate-400 text-center mb-6 text-sm block",
                          socialButtonsBlockButton: "w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 rounded-lg py-3 px-4 font-medium transition-all duration-200 text-sm mb-4",
                          formButtonPrimary: "w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 text-base mt-4",
                          formFieldInput: "w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200",
                          formFieldLabel: "text-slate-700 dark:text-slate-300 font-medium text-sm mb-2",
                          identityPreviewText: "text-slate-600 dark:text-slate-400",
                          formFieldSuccessText: "text-green-600 dark:text-green-400",
                          formFieldErrorText: "text-red-600 dark:text-red-400",
                          footerActionLink: "text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 font-medium",
                          form: "space-y-6",
                          formField: "space-y-2",
                          dividerRow: "my-6",
                          dividerText: "text-slate-500 text-sm"
                        },
                        variables: {
                          colorPrimary: "#8b5cf6"
                        }
                      }}
                    />
                  </div>

                  {/* Trust Indicators for Mobile */}
                  <div className="space-y-4">
                   

                    <div className="text-center">
                      <p className="text-sm text-slate-600 dark:text-slate-300 font-semibold">
                        No card required · Takes 30 seconds
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial - Shows on both mobile and desktop, but at the end on mobile */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-slate-200 dark:border-slate-700"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-rose-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-lg">S</span>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Sarah M.</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Creative Director</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex mb-3">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-amber-400 fill-current mr-1" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-slate-700 dark:text-slate-300 leading-relaxed italic">
                      "I finally understand why I sabotage my relationships when they get too close. The AI insights helped me see patterns I'd been blind to for years. This isn't just journaling—it's real therapeutic work."
                    </blockquote>
                    <div className="flex justify-between items-center pt-3 border-t border-slate-200 dark:border-slate-600">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Verified user • 3 months of shadow work
                      </span>
                      <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full">
                        Breakthrough
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Signup Form (Desktop only) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full flex justify-center lg:justify-center xl:justify-end hidden lg:flex order-2"
            >
              <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-8 xl:ml-0">
                {/* Clerk SignUp Component with header inside */}
                <div className="signup-form-container-expanded mb-10">
                  <SignUp 
                    routing="path"
                    path="/landing/signup"
                    signInUrl="/sign-in"
                    afterSignUpUrl="/complete-profile"
                    appearance={{
                      elements: {
                        rootBox: "w-full",
                        card: "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 w-full shadow-lg",
                        headerTitle: "text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center block",
                        headerSubtitle: "text-slate-600 dark:text-slate-400 text-center mb-6 text-sm block",
                        socialButtonsBlockButton: "w-full bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600 rounded-lg py-3 px-4 font-medium transition-all duration-200 text-sm mb-4",
                        formButtonPrimary: "w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 text-base mt-4",
                        formFieldInput: "w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200",
                        formFieldLabel: "text-slate-700 dark:text-slate-300 font-medium text-sm mb-2",
                        identityPreviewText: "text-slate-600 dark:text-slate-400",
                        formFieldSuccessText: "text-green-600 dark:text-green-400",
                        formFieldErrorText: "text-red-600 dark:text-red-400",
                        footerActionLink: "text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 font-medium",
                        form: "space-y-6",
                        formField: "space-y-2",
                        dividerRow: "my-6",
                        dividerText: "text-slate-500 text-sm"
                      },
                      variables: {
                        colorPrimary: "#8b5cf6"
                      },
                      localization: {
                        formButtonPrimary: "Start Free"
                      }
                    }}
                  />

                </div>

              {/* Trust Indicators */}
                <div className="space-y-8">
                 

                  {/* Trusted by Section */}
                  <div className="text-center space-y-6">
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-semibold">
                      No card required · Takes 30 seconds
                    </p>
                  
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="text-center pb-8"
      >
        <div className="inline-flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400">
          <span>Join thousands discovering their shadow self</span>
        </div>
      </motion.div>
    </div>
  );
}