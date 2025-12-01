import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePageTitle } from "@/hooks/usePageTitle";
import { Link } from "wouter";
import { 
  ArrowRight, 
  Heart, 
  Brain, 
  Sparkles, 
  Eye,
  Target,
  Star,
  Moon,
  Shield,
  Zap,
  Users,
  TrendingUp,
  CheckCircle
} from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth, SignInButton } from "@clerk/clerk-react";
import Navigation from "@/components/navigation";
import { useEventTracking } from "@/hooks/useAnalytics";

export default function Landing() {
  usePageTitle("AI-Powered Shadow Work Therapy");
  const [, setLocation] = useLocation();
  const { isSignedIn } = useAuth();
  const { trackButtonClick } = useEventTracking();


  const handleGetStarted = () => {
    const pricingSection = document.getElementById("pricing-section");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSignIn = () => {
    setLocation("/sign-in");
  };

  const benefits = [
    {
      icon: Eye,
      title: "Recognize Hidden Patterns",
      description: "Discover the unconscious behaviors sabotaging your relationships and goals"
    },
    {
      icon: Heart,
      title: "Heal Emotional Wounds",
      description: "Transform suppressed emotions into sources of strength and authenticity"
    },
    {
      icon: Brain,
      title: "Develop Self-Compassion",
      description: "Turn harsh self-judgment into loving inner wisdom and acceptance"
    },
    {
      icon: Target,
      title: "Create Lasting Change",
      description: "Integrate shadow aspects for genuine personal transformation"
    }
  ];

  const aiFeatures = [
    {
      title: "Emotional Patterns",
      description: "Identify recurring emotional triggers and responses"
    },
    {
      title: "Shadow Aspects",
      description: "Uncover hidden parts of yourself seeking integration"
    },
    {
      title: "Deeper Insights",
      description: "Understand the root causes behind your behaviors"
    },
    {
      title: "Integration Practices",
      description: "Receive personalized exercises for healing and growth"
    }
  ];

  const testimonials = [
    {
      name: "Sarah M.",
      role: "Creative Director",
      quote: "I finally understand why I push people away when they get close. The insights helped me heal a 20-year pattern.",
      rating: 5,
      transformation: "From isolation to authentic connection"
    },
    {
      name: "Marcus R.",
      role: "Entrepreneur", 
      quote: "The AI prompts took me deeper than years of therapy. I feel like I'm meeting myself for the first time.",
      rating: 5,
      transformation: "From self-doubt to inner confidence"
    },
    {
      name: "Elena K.",
      role: "Artist",
      quote: "My perfectionism was killing my creativity. Shadow work showed me how to embrace my imperfections as gifts.",
      rating: 5,
      transformation: "From paralysis to creative flow"
    }
  ];

  const stats = [
    { number: "7", label: "Days to breakthrough", icon: TrendingUp },
    { number: "94%", label: "Feel more authentic", icon: Heart },
    { number: "30", label: "Assessment questions", icon: Brain },
    { number: "6", label: "Integration dimensions", icon: Target }
  ];

  const features = [
    {
      icon: Brain,
      title: "Shadow Integration Assessment",
      description: "Comprehensive evaluation across 6 dimensions of psychological integration",
      gradient: "from-purple-500 to-indigo-600"
    },
    {
      icon: Sparkles,
      title: "AI Journal Analysis", 
      description: "Deep insights from your journal entries revealing patterns and shadow aspects",
      gradient: "from-rose-500 to-pink-600"
    },
    {
      icon: TrendingUp,
      title: "Progress Dashboard",
      description: "Track your emotional patterns, journal streaks, and integration progress",
      gradient: "from-emerald-500 to-teal-600"
    },
    {
      icon: Eye,
      title: "Daily Reflections",
      description: "Personalized prompts that guide you toward greater self-awareness",
      gradient: "from-amber-500 to-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-rose-50 dark:from-gray-950 dark:via-purple-950/50 dark:to-slate-900 overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 sm:pb-32 overflow-hidden">
        {/* Advanced floating elements with different animations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-200/40 to-rose-200/40 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div 
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-rose-200/20 to-amber-200/20 rounded-full blur-3xl"
            animate={{
              x: [-100, 100, -100],
              y: [-50, 50, -50],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              className="text-center mb-16 sm:mb-20 pt-16 sm:pt-20"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >

              {/* Headline with staggered animation */}
              <motion.h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <motion.span 
                  className="block bg-gradient-to-r from-purple-600 via-rose-600 to-orange-500 bg-clip-text text-transparent mb-2"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Stuck in the same patterns?
                </motion.span>
                <motion.span 
                  className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  Your shadow might be running the show.
                </motion.span>
              </motion.h1>

              {/* Enhanced subheadline */}
              <motion.p 
                className="text-lg sm:text-2xl md:text-3xl text-slate-700 dark:text-slate-300 mb-8 sm:mb-12 max-w-4xl mx-auto font-light leading-relaxed px-4 sm:px-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                Explore your shadow self in minutes a day—with
                <span className="text-purple-600 dark:text-purple-400 font-medium"> personalized prompts, deep insights, and AI that sees patterns you can't.</span>
              </motion.p>



              {/* Enhanced CTAs */}
              <motion.div 
                className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 sm:mb-20 px-4 sm:px-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    onClick={handleGetStarted}
                    size="lg"
                    className="group bg-gradient-to-r from-purple-600 via-rose-600 to-orange-500 hover:from-purple-700 hover:via-rose-700 hover:to-orange-600 text-white px-8 sm:px-12 py-6 sm:py-7 rounded-full font-bold text-lg sm:text-xl transition-all duration-500 shadow-2xl hover:shadow-purple-500/25 w-full sm:w-auto min-h-[56px]"
                  >
                    <Sparkles className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                    <span  onClick={() => {
                        const section = document.getElementById("pricing-section"); 
                        section?.scrollIntoView({ behavior: "smooth" });
                      }}>Begin Your Journey Free</span>
                    <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    onClick={handleSignIn}
                    variant="outline"
                    size="lg"
                    className="px-8 sm:px-10 py-6 sm:py-7 font-semibold text-lg rounded-full border-2 border-purple-300 dark:border-purple-600 hover:border-purple-400 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/50 transition-all duration-300 backdrop-blur-sm w-full sm:w-auto min-h-[56px]"
                  >
                    Sign In
                  </Button>
                </motion.div>
              </motion.div>

              {/* Enhanced Social Proof with animations */}
              <motion.div 
                className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto px-4 sm:px-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.8 }}
              >
                {[
                  { icon: Eye, number: "7", label: "days to see patterns" },
                  { icon: Brain, number: "100%", label: "personalized prompts" },
                  { icon: Heart, number: "3x", label: "deeper self-awareness" },
                  { icon: TrendingUp, number: "15", label: "core emotions" }
                ].map((stat, index) => (
                  <motion.div 
                    key={index}
                    className="text-center group"
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-rose-100 dark:from-purple-900/50 dark:to-rose-900/50 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:from-purple-200 group-hover:to-rose-200 dark:group-hover:from-purple-800/50 dark:group-hover:to-rose-800/50 transition-colors">
                      <stat.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="text-3xl font-bold text-purple-700 dark:text-purple-300 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="py-16 sm:py-32 bg-white dark:bg-gray-950 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="bg-gradient-to-br from-purple-50 via-rose-50 to-orange-50 dark:from-purple-950/30 dark:via-rose-950/30 dark:to-orange-950/30 rounded-3xl p-8 sm:p-16 border border-purple-100 dark:border-purple-800/50 shadow-2xl relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Floating elements inside demo */}
              <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-br from-purple-200/30 to-rose-200/30 rounded-full blur-2xl"></div>
              <div className="absolute bottom-4 left-4 w-24 h-24 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full blur-2xl"></div>

              <div className="relative">
                <div className="text-center mb-8 sm:mb-12 px-4 sm:px-0">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-100 mb-4">Experience Shadow Work in Action</h2>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">See how our AI guides you through psychological integration</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center px-4 sm:px-0">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-white dark:bg-gray-900/50 rounded-3xl p-8 shadow-xl border border-purple-100/50 dark:border-purple-700/30">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-rose-500 rounded-xl flex items-center justify-center">
                          <Moon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 dark:text-slate-100">Personalized Prompt</h4>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Generated just for you</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                          "Notice when you feel defensive today. What story are you protecting? 
                          What would happen if you let that story soften?"
                        </p>
                        <div className="flex gap-2">
                          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">Defensiveness</span>
                          <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 rounded-full text-sm font-medium">Identity</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-white dark:bg-gray-900/50 rounded-3xl p-8 shadow-xl border border-blue-100/50 dark:border-blue-700/30">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 dark:text-slate-100">AI Integration Insight</h4>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Deep pattern analysis</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          "Your defensiveness often masks a deep sensitivity and fear of being misunderstood. 
                          This pattern suggests you may benefit from practicing self-compassion when feeling judged."
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="bg-emerald-50 dark:bg-emerald-950/50 p-3 rounded-lg">
                            <div className="font-semibold text-emerald-800 dark:text-emerald-300">Shadow Aspect</div>
                            <div className="text-emerald-600 dark:text-emerald-400">Fear of vulnerability</div>
                          </div>
                          <div className="bg-amber-50 dark:bg-amber-950/50 p-3 rounded-lg">
                            <div className="font-semibold text-amber-800 dark:text-amber-300">Integration</div>
                            <div className="text-amber-600 dark:text-amber-400">Embrace sensitivity as strength</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Digital vs Physical Journal Comparison */}
      <section className="py-16 sm:py-32 bg-gradient-to-br from-slate-50 via-purple-50/50 to-rose-50 dark:from-gray-900 dark:via-purple-950/30 dark:to-rose-950/30 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-300/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-300/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-slate-100">
                Why Digital Shadow Work
                <span className="block bg-gradient-to-r from-purple-600 via-rose-600 to-orange-500 bg-clip-text text-transparent">
                  Beats Physical Journals
                </span>
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Traditional journals give you blank pages. We give you personalized guidance, AI insights, and therapeutic expertise in your pocket.
              </p>
            </motion.div>

            {/* Comparison Grid */}
            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {/* Physical Journal Side */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-white dark:bg-gray-900/50 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-lg h-full">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">📖</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Physical Journals</h3>
                      <p className="text-gray-500 dark:text-gray-400">Traditional approach</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {[
                      { issue: "Blank page syndrome", desc: "Staring at empty pages with no guidance" },
                      { issue: "Generic prompts", desc: "One-size-fits-all questions that miss your unique patterns" },
                      { issue: "No pattern recognition", desc: "Can't see connections across months of entries" },
                      { issue: "No professional guidance", desc: "Left to interpret your own psychological patterns" },
                      { issue: "Limited accessibility", desc: "Easy to forget at home or lose track of" },
                      { issue: "No progress tracking", desc: "Hard to measure growth over time" }
                    ].map((item, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/50 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{item.issue}</h4>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Digital Journal Side */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-purple-50 to-rose-50 dark:from-purple-950/50 dark:to-rose-950/50 rounded-3xl p-8 border border-purple-200 dark:border-purple-700 shadow-xl h-full relative overflow-hidden">
                  <div className="absolute top-4 right-4 w-24 h-24 bg-gradient-to-br from-purple-200/30 to-rose-200/30 rounded-full blur-xl"></div>

                  <div className="relative">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-rose-500 rounded-xl flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-purple-900 dark:text-purple-100">ShadowPath AI</h3>
                        <p className="text-purple-600 dark:text-purple-400">Intelligent guidance</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {[
                        { feature: "AI-powered prompts", desc: "Personalized questions based on your emotional state and patterns", icon: Brain },
                        { feature: "Instant insights", desc: "Real-time analysis of your writing patterns and shadow aspects", icon: Eye },
                        { feature: "Pattern recognition", desc: "Automatically identifies recurring themes across all entries", icon: Target },
                        { feature: "Therapeutic guidance", desc: "Carl Jung-inspired shadow work principles built into every prompt", icon: Heart },
                        { feature: "Always accessible", desc: "Available 24/7 on any device, synced across platforms", icon: Shield },
                        { feature: "Progress visualization", desc: "Track emotional growth and integration over time", icon: TrendingUp }
                      ].map((item, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center flex-shrink-0 mt-1">
                            <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-1">{item.feature}</h4>
                            <p className="text-purple-700 dark:text-purple-300 text-sm">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Stats */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {[
                { stat: "100%", label: "Personalized", desc: "Every prompt tailored to you" },
                { stat: "24/7", label: "Available", desc: "Journal anytime, anywhere" },
                { stat: "15+", label: "Core Emotions", desc: "Comprehensive emotional mapping" },
                { stat: "∞", label: "Insights", desc: "Unlimited AI analysis" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent mb-2">
                    {item.stat}
                  </div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100 mb-1">{item.label}</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* App Features Deep Dive */}
      <section className="py-16 sm:py-32 bg-gradient-to-br from-slate-50 to-purple-50 dark:from-gray-900 dark:to-purple-950/30 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="text-center mb-16 sm:mb-20 px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-6 text-slate-800 dark:text-slate-100">
                Your Complete
                <span className="block bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">
                  Shadow Work Toolkit
                </span>
              </h2>
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Every feature designed to support your journey from unconscious reactivity to conscious integration.
              </p>
            </motion.div>

            {/* Jung-inspired section */}
            <motion.div 
              className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 rounded-3xl p-6 sm:p-8 md:p-12 mb-16 sm:mb-20 border border-amber-200/50 dark:border-amber-700/30 relative overflow-hidden mx-4 sm:mx-0"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-6 right-6 w-24 h-24 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-full blur-2xl"></div>
              <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center relative">
                <div>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-200 to-orange-200 flex items-center justify-center mb-6 border-2 border-amber-300/50">
                    <Brain className="w-10 h-10 text-amber-700" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-6">Carl Jung's Revolutionary Approach</h3>
                  <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                    "Until you make the unconscious conscious, it will direct your life and you will call it fate." 
                    Our platform digitizes Jung's profound insights into an accessible, AI-guided experience.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-amber-500 dark:bg-amber-400 rounded-full"></div>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Shadow Integration Assessment</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-amber-500 dark:bg-amber-400 rounded-full"></div>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Archetypal Pattern Recognition</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-amber-500 dark:bg-amber-400 rounded-full"></div>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Projection Identification Tools</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-900/50 rounded-2xl p-8 shadow-xl border border-amber-100/50 dark:border-amber-700/30">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/50 dark:to-orange-900/50 mx-auto mb-4 flex items-center justify-center border border-amber-200 dark:border-amber-700">
                      <img 
                        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMTgiIGZpbGw9IiNGNTlFMEIiLz4KPHN2ZyB4PSIxMCIgeT0iMTAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIj4KPHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bS0yIDE1bC01LTUgMS40MS0xLjQxTDEwIDE0LjE3bDcuNTktNy41OUwxOSA4bC05IDl6IiBmaWxsPSIjRkZGRkZGIi8+Cjwvc3ZnPgo8L3N2Zz4=" 
                        alt="Carl Jung Portrait" 
                        className="w-8 h-8"
                      />
                    </div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">Carl Jung</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Founder of Analytical Psychology</p>
                  </div>
                  <blockquote className="text-slate-700 dark:text-slate-300 italic text-center leading-relaxed">
                    "The meeting with oneself is, at first, the meeting with one's own shadow."
                  </blockquote>
                </div>
              </div>
            </motion.div>

            {/* Complete Features Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16 sm:mb-20 px-4 sm:px-0">
              {[
                {
                  icon: Brain,
                  title: "Shadow Integration Assessment",
                  description: "30-question psychological evaluation measuring 6 dimensions of shadow work progress",
                  features: ["Self-awareness scoring", "Emotional regulation metrics", "Integration progress tracking"],
                  gradient: "from-purple-500 to-indigo-600"
                },
                {
                  icon: Sparkles,
                  title: "AI-Powered Journal Prompts",
                  description: "Personalized therapeutic prompts based on your emotional state and triggers",
                  features: ["15 core emotions", "Intensity scaling", "Context-aware generation"],
                  gradient: "from-rose-500 to-pink-600"
                },
                {
                  icon: TrendingUp,
                  title: "Progress Analytics Dashboard",
                  description: "Visual tracking of your emotional patterns, streaks, and breakthrough moments",
                  features: ["Entry streak tracking", "Emotion trend analysis", "Pattern recognition"],
                  gradient: "from-emerald-500 to-teal-600"
                },
                {
                  icon: Eye,
                  title: "Daily Shadow Reflection",
                  description: "Curated daily prompts that gently guide you toward greater self-awareness",
                  features: ["Daily check-ins", "Mood tracking", "Reflection insights"],
                  gradient: "from-amber-500 to-orange-600"
                },
                {
                  icon: Sparkles,
                  title: "AI Journal Insights",
                  description: "Deep analysis of your journal entries revealing emotional patterns and shadow aspects",
                  features: ["Pattern recognition", "Shadow trait identification", "Integration exercises"],
                  gradient: "from-violet-500 to-purple-600"
                },
                {
                  icon: Shield,
                  title: "Shadow Work Academy",
                  description: "Educational resources covering the 6 dimensions of shadow work and integration",
                  features: ["Self-awareness guidance", "Relationship patterns", "Inner critic work"],
                  gradient: "from-blue-500 to-indigo-600"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800/50 h-full">
                    <CardContent className="p-8">
                      <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100 group-hover:text-purple-700 dark:group-hover:text-purple-400 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">{feature.description}</p>
                      {feature.title === "Shadow Integration Assessment" && (
                        <p className="text-sm text-amber-600 dark:text-amber-400 font-medium mb-6">
                          Free: 1 assessment • Premium: Unlimited
                        </p>
                      )}
                      {feature.title === "AI-Powered Journal Prompts" && (
                        <p className="text-sm text-amber-600 dark:text-amber-400 font-medium mb-6">
                          Free: 5 entries/month • Premium: Unlimited
                        </p>
                      )}
                      {(feature.title === "Progress Analytics Dashboard" || feature.title === "Daily Shadow Reflection" || feature.title === "AI Journal Insights" || feature.title === "Shadow Work Academy") && (
                        <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-6">
                          Available on all plans
                        </p>
                      )}
                      <ul className="space-y-2">
                        {feature.features.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <div className="w-1.5 h-1.5 bg-purple-400 dark:bg-purple-500 rounded-full"></div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Benefits with animations */}
            <motion.div 
              className="text-center mb-12 sm:mb-16 px-4 sm:px-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl sm:text-4xl font-bold mb-6 text-slate-800 dark:text-slate-100">Transform Through Understanding</h3>
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                Shadow work isn't about fixing what's broken — it's about integrating what's hidden so you can live as your authentic, whole self.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-4 sm:px-0">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index} 
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-100">{benefit.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-24 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-slate-800 dark:text-slate-100">
                AI That Understands Your Inner World
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                Our AI doesn't just analyze your words — it recognizes the deeper patterns and offers gentle guidance toward healing and integration.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aiFeatures.map((feature, index) => (
                <Card key={index} className="border-purple-100 dark:border-purple-800 hover:border-purple-200 dark:hover:border-purple-700 transition-colors duration-300 hover:shadow-lg dark:bg-gray-900/50">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-100">{feature.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Pricing Section */}
      <section id="pricing-section" className="py-24 bg-gradient-to-br from-slate-50 via-purple-50/50 to-rose-50 dark:from-gray-900 dark:via-purple-950/30 dark:to-rose-950/30 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-300/15 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Pricing Header */}
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-slate-900 dark:text-slate-100">
                Choose Your Path to
                <span className="block bg-gradient-to-r from-purple-600 via-rose-600 to-orange-500 bg-clip-text text-transparent">
                  Inner Freedom
                </span>
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                Start your shadow work journey for free. Upgrade when you're ready to dive deeper into transformation.
              </p>
            </motion.div>



            {/* Pricing Cards */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Free Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Card className="border-2 border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-500 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm h-full relative">
                  <CardContent className="p-8">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Explorer</h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-6">Perfect to get started</p>
                      <div className="mb-8">
                        <span className="text-5xl font-bold text-slate-900 dark:text-slate-100">$0</span>
                        <span className="text-slate-500 dark:text-slate-400">/month</span>
                      </div>

                      <ul className="space-y-4 mb-8 text-left">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">5 AI journal entries per month</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">1 shadow integration assessment</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">AI insights & analysis</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Daily reflection prompts</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Progress tracking</span>
                        </li>
                      </ul>

                      <Button 
                         onClick={() => setLocation('/sign-up')}
                        className="w-full group bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800 transition-all duration-300"
                        size="lg"
                      >
                        <span>Start Free</span>
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
                        No credit card required
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Monthly Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                <Card className="border-2 border-purple-200 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-500 transition-all duration-500 bg-white dark:bg-gray-900 h-full">
                  <CardContent className="p-8">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent mb-2">
                        Transformer
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-6">For serious inner work</p>
                      <div className="mb-8">
                        <span className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-rose-600 bg-clip-text text-transparent">$10</span>
                        <span className="text-slate-500 dark:text-slate-400">/month</span>
                      </div>

                      <ul className="space-y-4 mb-8 text-left">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Unlimited journal entries</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Unlimited assessments</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">AI insights & analysis</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Detailed progress analytics</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-purple-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Priority support</span>
                        </li>
                      </ul>

                      {isSignedIn ? (
                        <Button 
                          onClick={() => setLocation('/subscribe?plan=monthly')}
                          className="w-full group bg-gradient-to-r from-purple-600 via-rose-600 to-orange-500 hover:from-purple-700 hover:via-rose-700 hover:to-orange-600 transition-all duration-300 text-white shadow-xl hover:shadow-purple-500/25"
                          size="lg"
                        >
                          <span>Start Monthly</span>
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => {
                            trackButtonClick('start_monthly_plan', 'pricing_card');
                            window.location.href = `/sign-up?redirect_url=${encodeURIComponent('/subscribe?plan=monthly')}`;
                          }}
                          className="w-full group bg-gradient-to-r from-purple-600 via-rose-600 to-orange-500 hover:from-purple-700 hover:via-rose-700 hover:to-orange-600 transition-all duration-300 text-white shadow-xl hover:shadow-purple-500/25"
                          size="lg"
                        >
                          <span>Start Monthly</span>
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Yearly Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Card className="border-2 border-green-200 dark:border-green-700 hover:border-green-400 dark:hover:border-green-500 transition-all duration-500 bg-white dark:bg-gray-900 h-full">

                  <CardContent className="p-8">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                        Master
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-6">Deep integration work</p>
                      <div className="mb-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <span className="text-3xl text-slate-400 dark:text-slate-500 line-through">$120</span>
                          <span className="text-5xl font-bold text-slate-900 dark:text-slate-100">$96</span>
                        </div>
                        <span className="text-slate-500 dark:text-slate-400">/year</span>
                      </div>



                      <ul className="space-y-4 mb-8 text-left">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Everything in Transformer</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">20% savings ($24/year)</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Early access to new features</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300">Annual progress reports</span>
                        </li>

                      </ul>

                      {isSignedIn ? (
                        <Button 
                          onClick={() => setLocation('/subscribe?plan=yearly')}
                          className="w-full group bg-gradient-to-r from-green-600 via-emerald-600 to-teal-500 hover:from-green-700 hover:via-emerald-700 hover:to-teal-600 transition-all duration-300 text-white shadow-xl hover:shadow-green-500/25"
                          size="lg"
                        >
                          <span>Start Yearly</span>
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => {
                            trackButtonClick('start_yearly_plan', 'pricing_card');
                            window.location.href = `/sign-up?redirect_url=${encodeURIComponent('/subscribe?plan=yearly')}`;
                          }}
                          className="w-full group bg-gradient-to-r from-green-600 via-emerald-600 to-teal-500 hover:from-green-700 hover:via-emerald-700 hover:to-teal-600 transition-all duration-300 text-white shadow-xl hover:shadow-green-500/25"
                          size="lg"
                        >
                          <span>Start Yearly</span>
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

            </div>

            {/* Trust Indicators */}
            <motion.div 
              className="mt-16 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
                <div className="flex flex-col items-center">
                  <Shield className="w-8 h-8 text-green-500 mb-2" />
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Secure & Private</p>
                </div>
                <div className="flex flex-col items-center">
                  <Heart className="w-8 h-8 text-rose-500 mb-2" />
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Cancel Anytime</p>
                </div>
                <div className="flex flex-col items-center">
                  <Zap className="w-8 h-8 text-amber-500 mb-2" />
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Instant Access</p>
                </div>
                <div className="flex flex-col items-center">
                  <Users className="w-8 h-8 text-purple-500 mb-2" />
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Join 10k+ Users</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials */}
      <section className="py-24 bg-white dark:bg-gray-950 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-slate-800 dark:text-slate-100">
                Real Transformations
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                See how others have found freedom through shadow work
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah M.",
                  role: "Creative Director",
                  quote: "I finally understand why I sabotage my relationships. The AI insights helped me see patterns I never noticed before.",
                  rating: 5,
                  transformation: "Improved relationship dynamics"
                },
                {
                  name: "Marcus L.",
                  role: "Entrepreneur",
                  quote: "The shadow work assessments revealed how my fear of failure was actually driving my perfectionism. Life-changing.",
                  rating: 5,
                  transformation: "Reduced perfectionist anxiety"
                },
                {
                  name: "Elena K.",
                  role: "Therapist",
                  quote: "As a professional, I'm impressed by the depth of psychological insight. This is real therapeutic work, not just journaling.",
                  rating: 5,
                  transformation: "Enhanced self-awareness"
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true }}
                >
                  <Card className="border-0 bg-gradient-to-br from-purple-50 to-rose-50 dark:from-purple-950/50 dark:to-rose-950/50 shadow-lg hover:shadow-xl transition-all duration-500 h-full">
                    <CardContent className="p-8">
                      <div className="flex mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current text-amber-400" />
                        ))}
                      </div>
                      <blockquote className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed text-lg italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="border-t border-purple-200 dark:border-purple-700 pt-4">
                        <div className="font-bold text-slate-800 dark:text-slate-100">{testimonial.name}</div>
                        <div className="text-slate-600 dark:text-slate-400 text-sm mb-3">{testimonial.role}</div>
                        <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-3">
                          <div className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wide mb-1">
                            Impact
                          </div>
                          <div className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                            {testimonial.transformation}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA with enhanced design */}
      <section className="py-32 bg-gradient-to-br from-slate-900 via-purple-900 to-rose-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-rose-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-indigo-500/15 to-purple-500/15 rounded-full blur-3xl"
            animate={{
              scale: [1.3, 1, 1.3],
              opacity: [0.1, 0.25, 0.1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 3
            }}
          />
        </div>

        <div className="container relative mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Jung quote for final inspiration */}
              <motion.blockquote 
                className="text-lg text-purple-300 italic mb-12 max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                viewport={{ once: true }}
              >
                "One does not become enlightened by imagining figures of light, but by making the darkness conscious."
                <cite className="block text-purple-400 mt-2 not-italic text-sm">— Carl Jung</cite>
              </motion.blockquote>

              <motion.h2 
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 text-white leading-tight px-4 sm:px-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                viewport={{ once: true }}
              >
                Your Shadow Is Waiting
                <span className="block bg-gradient-to-r from-purple-400 via-rose-400 to-orange-400 bg-clip-text text-transparent">
                  to Be Embraced
                </span>
              </motion.h2>

              <motion.p 
                className="text-lg sm:text-xl md:text-2xl text-purple-100 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                viewport={{ once: true }}
              >
                The parts of yourself you've hidden hold the keys to your freedom. Step into wholeness through conscious integration.
              </motion.p>



              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-12"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8"
                >
                  <Button 
                    onClick={handleGetStarted}
                    size="lg"
                    className="group bg-gradient-to-r from-purple-500 via-rose-500 to-orange-500 hover:from-purple-600 hover:via-rose-600 hover:to-orange-600 text-white px-8 sm:px-16 py-6 sm:py-8 rounded-full font-bold text-lg sm:text-xl transition-all duration-500 shadow-2xl hover:shadow-purple-500/50 hover:scale-105 min-h-[56px] border border-purple-400/30 whitespace-nowrap"
                  >
                    <Sparkles className="w-6 h-6 mr-4 group-hover:rotate-12 transition-transform" />
                    <span>Begin Your Integration Journey Free</span>
                    <ArrowRight className="w-6 h-6 ml-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div 
                className="text-purple-300 text-sm space-y-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <p>✨ Free to start - no credit card required</p>
                <p>📝 5 journal entries + 1 assessment free</p>
                <p>🔒 Complete privacy and security</p>
                <p>⚡ Start seeing patterns in 7 days</p>

                {/* More prominent privacy policy link for Google verification */}
                <div className="mt-6 pt-4 border-t border-purple-500/20">
                  <p className="text-purple-300 text-base mb-2">
                    Before you begin, please review our policies:
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 text-purple-200">
                    <Link 
                      href="/privacy" 
                      className="px-4 py-2 border border-purple-400/50 rounded-lg hover:bg-purple-500/20 hover:text-white transition-all duration-300 font-medium"
                    >
                      Privacy Policy
                    </Link>
                    <Link 
                      href="/terms" 
                      className="px-4 py-2 border border-purple-400/50 rounded-lg hover:bg-purple-500/20 hover:text-white transition-all duration-300 font-medium"
                    >
                      Terms of Service
                    </Link>
                  </div>
                </div>

                <p className="text-purple-400/80 text-xs mt-4">
                  By using our platform, you agree to our{" "}
                  <Link href="/privacy" className="underline hover:text-purple-300 transition-colors">
                    Privacy Policy
                  </Link>
                  {" "}and{" "}
                  <Link href="/terms" className="underline hover:text-purple-300 transition-colors">
                    Terms of Service
                  </Link>
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800/5 dark:border-slate-800/20 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Brand */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-mystical-500 to-amber-500 rounded-full flex items-center justify-center">
                    <Moon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white dark:text-slate-100">ShadowPath</span>
                </div>
                <p className="text-mystical-300 dark:text-slate-300 text-sm max-w-md">
                  AI-powered shadow work therapy platform for conscious integration and personal transformation.
                </p>
                <p className="text-mystical-400 dark:text-slate-400 text-xs">
                  Not a substitute for professional mental health treatment.
                </p>
              </div>

              {/* Legal & Support */}
              <div className="space-y-4">
                <h3 className="text-white dark:text-slate-100 font-semibold">Legal & Support</h3>
                <div className="space-y-2">
                  <Link href="/privacy" className="block text-mystical-300 dark:text-slate-300 hover:text-amber-400 dark:hover:text-amber-400 transition-colors text-sm">
                    Privacy Policy
                  </Link>
                  <Link href="/terms" className="block text-mystical-300 dark:text-slate-300 hover:text-amber-400 dark:hover:text-amber-400 transition-colors text-sm">
                    Terms of Service
                  </Link>
                  <a href="mailto:support@shadowpath.life" className="block text-mystical-300 dark:text-slate-300 hover:text-amber-400 dark:hover:text-amber-400 transition-colors text-sm">
                    Contact Support
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800/5 dark:border-slate-800/15 pt-8">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-mystical-400 dark:text-slate-400 text-sm">
                  © 2025 ShadowPath. All rights reserved.
                </p>
                <div className="flex items-center gap-4 text-xs text-mystical-500 dark:text-slate-500">
                  <span>Crisis Support: 988 (Suicide Prevention)</span>
                  <span>|</span>
                  <span>Emergency: 911</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}