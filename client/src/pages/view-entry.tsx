import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  MessageCircle, 
  Brain,
  Sparkles,
  Lightbulb,
  Heart,
  Loader2,
  Clock,
  Tag,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Search,
  Target,
  Zap,
  BookOpen
} from "lucide-react";

interface JournalEntry {
  id: number;
  emotion: string;
  intensity: number;
  trigger: string;
  prompt: string;
  promptData?: {
    context: string;
    whatsHappening: string;
    whyThisMatters: string;
    questions: Array<{
      question: string;
      helperText: string;
    }>;
  };
  prompt_data?: any; // Database field name
  content: string;
  createdAt: string;
  tags?: string[];
  aiInsights?: {
    emotionalPatterns: string[];
    shadowTraits: string[];
    reflections: string[];
    exercises: string[];
  };
}

// Emotion color mapping for visual hierarchy
const emotionColors: Record<string, string> = {
  joy: "bg-yellow-100 border-yellow-300 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-400",
  sadness: "bg-blue-100 border-blue-300 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400",
  anger: "bg-red-100 border-red-300 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400",
  fear: "bg-purple-100 border-purple-300 text-purple-800 dark:bg-purple-900/20 dark:border-purple-800 dark:text-purple-400",
  anxiety: "bg-orange-100 border-orange-300 text-orange-800 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-400",
  guilt: "bg-gray-100 border-gray-300 text-gray-800 dark:bg-gray-900/20 dark:border-gray-800 dark:text-gray-400",
  shame: "bg-slate-100 border-slate-300 text-slate-800 dark:bg-slate-900/20 dark:border-slate-800 dark:text-slate-400",
  disgust: "bg-green-100 border-green-300 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400",
  surprise: "bg-pink-100 border-pink-300 text-pink-800 dark:bg-pink-900/20 dark:border-pink-800 dark:text-pink-400",
  contempt: "bg-indigo-100 border-indigo-300 text-indigo-800 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-400",
  pride: "bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-400",
  envy: "bg-teal-100 border-teal-300 text-teal-800 dark:bg-teal-900/20 dark:border-teal-800 dark:text-teal-400",
  excitement: "bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-400",
  peace: "bg-cyan-100 border-cyan-300 text-cyan-800 dark:bg-cyan-900/20 dark:border-cyan-800 dark:text-cyan-400",
  love: "bg-fuchsia-100 border-fuchsia-300 text-fuchsia-800 dark:bg-fuchsia-900/20 dark:border-fuchsia-800 dark:text-fuchsia-400"
};

// AI Insights Component with Collapsible Sections
function AIInsightsSection({ entryId, existingInsights }: { entryId: number, existingInsights?: any }) {
  const [insights, setInsights] = useState(existingInsights);
  const [isGenerating, setIsGenerating] = useState(!existingInsights);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    patterns: true,
    shadows: false,
    reflections: false,
    exercises: false
  });

  // Fetch insights if they don't exist
  const { data: generatedInsights, isLoading: insightsLoading } = useQuery({
    queryKey: [`/api/journal-entries/${entryId}/insights`],
    queryFn: async () => {
      const response = await fetch(`/api/journal-entries/${entryId}/insights`, {
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate insights');
      }
      
      const data = await response.json();
      return data.aiInsights;
    },
    enabled: !existingInsights,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (generatedInsights) {
      setInsights(generatedInsights);
      setIsGenerating(false);
    }
  }, [generatedInsights]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  if (isGenerating || insightsLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-mystical-500 to-amber-500 rounded-lg flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-1 -right-1">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center"
              >
                <Sparkles className="w-2.5 h-2.5 text-white" />
              </motion.div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              AI Insights & Analysis
            </h3>
            <p className="text-sm text-mystical-600 dark:text-mystical-400">
              Analyzing your reflection patterns...
            </p>
          </div>
        </div>

        <Card className="border-0 bg-gradient-to-br from-mystical-50 to-amber-50 dark:from-mystical-950/20 dark:to-amber-950/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Loader2 className="w-5 h-5 animate-spin text-mystical-500" />
              <span className="text-gray-600 dark:text-gray-400">
                Identifying emotional patterns and shadow aspects...
              </span>
            </div>
            
            <div className="space-y-4 opacity-50">
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4"></div>
              </div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-2/3"></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  if (!insights) {
    return null;
  }

  const sections = [
    {
      key: 'patterns',
      title: 'Emotional Patterns',
      icon: TrendingUp,
      iconColor: 'text-mystical-500 dark:text-mystical-400',
      iconBg: 'bg-mystical-100 dark:bg-mystical-900/50',
      data: insights.emotionalPatterns,
      dotColor: 'bg-mystical-400'
    },
    {
      key: 'shadows',
      title: 'Shadow Aspects',
      icon: Lightbulb,
      iconColor: 'text-amber-500 dark:text-amber-400',
      iconBg: 'bg-amber-100 dark:bg-amber-900/50',
      data: insights.shadowTraits,
      dotColor: 'bg-amber-400'
    },
    {
      key: 'reflections',
      title: 'Key Reflections',
      icon: Heart,
      iconColor: 'text-rose-500 dark:text-rose-400',
      iconBg: 'bg-rose-100 dark:bg-rose-900/50',
      data: insights.reflections,
      dotColor: 'bg-rose-400'
    },
    {
      key: 'exercises',
      title: 'Integration Practices',
      icon: Sparkles,
      iconColor: 'text-purple-500 dark:text-purple-400',
      iconBg: 'bg-purple-100 dark:bg-purple-900/50',
      data: insights.exercises,
      dotColor: 'bg-purple-400'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-mystical-500 to-amber-500 rounded-lg flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            AI Insights & Analysis
          </h3>
          <p className="text-sm text-mystical-600 dark:text-mystical-400">
            Personalized observations from your reflection
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {sections.map((section, index) => {
          if (!section.data || section.data.length === 0) return null;
          
          const Icon = section.icon;
          const isOpen = openSections[section.key];
          
          return (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (index * 0.1) }}
            >
              <Collapsible open={isOpen} onOpenChange={() => toggleSection(section.key)}>
                <Card className="overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="w-full justify-between p-0 h-auto hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <CardHeader className="p-5 w-full">
                        <div className="flex items-center justify-between w-full">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${section.iconBg}`}>
                              <Icon className={`w-5 h-5 ${section.iconColor}`} />
                            </div>
                            <CardTitle className="text-lg font-medium text-gray-900 dark:text-gray-100 text-left">
                              {section.title}
                            </CardTitle>
                          </div>
                          <div className="flex-shrink-0">
                            {isOpen ? (
                              <ChevronUp className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                            )}
                          </div>
                        </div>
                      </CardHeader>
                    </Button>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent>
                    <CardContent className="px-5 pb-5 pt-0">
                      <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                        <ul className="space-y-4">
                          {section.data.map((item: string, itemIndex: number) => (
                            <motion.li
                              key={itemIndex}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 * itemIndex }}
                              className="flex items-start gap-3"
                            >
                              <div className={`w-2 h-2 ${section.dotColor} rounded-full mt-2 flex-shrink-0`}></div>
                              <span className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                {item}
                              </span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default function ViewEntry() {
  usePageTitle("Journal Entry");
  const [, setLocation] = useLocation();
  const [entryData, setEntryData] = useState<JournalEntry | null>(null);
  const [entryId, setEntryId] = useState<number | null>(null);
  const [sourceRoute, setSourceRoute] = useState<string>('/');

  useEffect(() => {
    // Check for stored entry data from journal submission
    const storedEntry = sessionStorage.getItem('completedJournalEntry');
    const pendingEntry = sessionStorage.getItem('pendingJournalEntry');
    
    console.log('📱 VIEW-ENTRY LOADING - storedEntry:', storedEntry);
    console.log('📱 VIEW-ENTRY LOADING - pendingEntry:', pendingEntry);
    
    if (storedEntry) {
      const entry = JSON.parse(storedEntry);
      console.log('✅ SETTING COMPLETED ENTRY DATA:', entry);
      setEntryData(entry);
      setEntryId(entry.id);
      sessionStorage.removeItem('completedJournalEntry');
      setSourceRoute('/dashboard');
      return; // Exit early - we have our data
    }
    
    if (pendingEntry) {
      const entry = JSON.parse(pendingEntry);
      console.log('✅ SETTING PENDING ENTRY DATA:', entry);
      setEntryData(entry);
      setEntryId(entry.id);
      // Don't remove pending entry yet - wait for real data
      setSourceRoute('/dashboard');
      
      // Set up a listener to check for completed entry
      const checkForCompletedEntry = () => {
        const completedEntry = sessionStorage.getItem('completedJournalEntry');
        if (completedEntry) {
          const realEntry = JSON.parse(completedEntry);
          console.log('🔄 UPDATING WITH REAL ENTRY DATA:', realEntry);
          setEntryData(realEntry);
          setEntryId(realEntry.id);
          sessionStorage.removeItem('pendingJournalEntry');
          sessionStorage.removeItem('completedJournalEntry');
        }
      };
      
      // Check immediately and set up interval
      checkForCompletedEntry();
      const interval = setInterval(checkForCompletedEntry, 100);
      
      // Clean up interval after 10 seconds
      setTimeout(() => {
        clearInterval(interval);
        sessionStorage.removeItem('pendingJournalEntry');
      }, 10000);
      
      return; // Exit early - we have our data
    }

    // Check URL parameters for entry ID
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (id && !isNaN(parseInt(id))) {
      setEntryId(parseInt(id));
      setSourceRoute('/entries');
      return; // Exit early - we have a valid ID
    }
    
    // Only redirect to dashboard if we have no data source at all
    console.log('❌ NO DATA FOUND - REDIRECTING TO DASHBOARD');
    setLocation('/dashboard');
  }, [setLocation]);

  // Fetch basic entry data first (fast, no AI insights)
  const { data: entry, isLoading: entryLoading, error } = useQuery({
    queryKey: ['/api/journal-entries', entryId],
    queryFn: async () => {
      if (!entryId) {
        throw new Error('No entry ID provided');
      }
      
      try {
        // First try to get basic entry without insights for fast loading
        const response = await fetch(`/api/journal-entries/${entryId}`, {
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Journal entry not found');
          }
          if (response.status === 401) {
            throw new Error('Please sign in to view this entry');
          }
          throw new Error(`Failed to fetch journal entry: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
      } catch (fetchError) {
        console.error('Error fetching journal entry:', fetchError);
        throw fetchError;
      }
    },
    enabled: !!entryId && !entryData, // Only fetch if we don't have data from sessionStorage
    retry: 2,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  useEffect(() => {
    if (entry && !entryData) {
      setEntryData(entry);
    }
  }, [entry, entryData]);

  const goBack = () => {
    setLocation(sourceRoute);
  };

  // Only show full loading if we don't have entryData and are still loading
  if ((entryLoading && !entryData) || !entryId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 animate-spin text-mystical-500 mx-auto" />
          <p className="text-muted-foreground">Loading your reflection...</p>
        </div>
      </div>
    );
  }

  if (error || (!entryData && !entryLoading)) {
    const errorMessage = error?.message || "Unable to load journal entry. Please try again.";
    
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" onClick={goBack} className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Card>
            <CardContent className="p-8 text-center">
              <h3 className="text-lg font-medium mb-2">
                {error?.message?.includes('not found') ? 'Entry Not Found' : 'Loading Error'}
              </h3>
              <p className="text-muted-foreground mb-6">
                {errorMessage}
              </p>
              <div className="space-x-3">
                <Button 
                  onClick={() => window.location.reload()} 
                  variant="outline"
                >
                  Try Again
                </Button>
                <Button onClick={goBack}>
                  Go Back
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!entryData) {
    return null;
  }

  // Handle different prompt data formats
  let promptData = null;
  let questions = [];
  let promptText = '';
  
  // Try different prompt data sources
  if (entryData.promptData) {
    promptData = entryData.promptData;
  } else if (entryData.prompt_data) {
    promptData = entryData.prompt_data;
  } else if (entryData.prompt && typeof entryData.prompt === 'object') {
    promptData = entryData.prompt;
  } else if (typeof entryData.prompt === 'string') {
    // Try to parse JSON string
    try {
      promptData = JSON.parse(entryData.prompt);
    } catch (e) {
      // If not JSON, treat as plain text
      promptText = entryData.prompt;
    }
  }
  
  if (promptData && typeof promptData === 'object') {
    questions = promptData.questions || promptData.subquestions || [];
    promptText = promptData.context || promptData.prompt || '';
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" onClick={goBack} className="mb-6 -ml-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {sourceRoute === '/dashboard' ? 'Dashboard' : 'Entries'}
          </Button>
          
          {/* Entry Overview */}
          <Card className="overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 mb-6">
            <CardContent className="p-4">
              {/* Top row: metadata */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Badge 
                    className={`px-3 py-1 text-sm font-medium ${
                      emotionColors[entryData.emotion.toLowerCase()] || 
                      'bg-gray-100 border-gray-300 text-gray-800 dark:bg-gray-900/20 dark:border-gray-800 dark:text-gray-400'
                    }`}
                  >
                    {entryData.emotion}
                  </Badge>
                  <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm">{entryData.intensity}/10 intensity</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">
                    {(() => {
                      try {
                        return entryData.createdAt ? 
                          format(new Date(entryData.createdAt), 'MMM d, yyyy • h:mm a') : 
                          'Just now';
                      } catch (error) {
                        return 'Just now';
                      }
                    })()}
                  </span>
                </div>
              </div>
              
              {/* Trigger section */}
              <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-amber-100 dark:bg-amber-900/50 flex-shrink-0">
                    <Target className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                      What triggered this reflection
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">
                      "{entryData.trigger}"
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="space-y-6">

          {/* Journal Prompt Section */}
          {promptText && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <Card className="overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
                <CardHeader className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-mystical-100 dark:bg-mystical-900/50">
                      <BookOpen className="w-5 h-5 text-mystical-500 dark:text-mystical-400" />
                    </div>
                    <CardTitle className="text-lg font-medium text-gray-900 dark:text-gray-100">
                      Journal prompt
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="px-5 pb-5 pt-0">
                  <div className="border-t border-gray-100 dark:border-gray-800 pt-4 space-y-4">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {promptText}
                    </p>
                    
                    {/* Questions */}
                    {questions.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Reflection questions:
                        </h4>
                        <div className="space-y-3">
                          {questions.map((questionItem: any, index: number) => {
                            const questionText = typeof questionItem === 'string' ? questionItem : (questionItem?.question || 'What am I noticing about this feeling?');
                            
                            return (
                              <div key={index} className="flex items-start gap-3">
                                <div className="w-6 h-6 bg-mystical-500 dark:bg-mystical-400 text-white dark:text-gray-900 rounded-md flex items-center justify-center text-xs font-semibold flex-shrink-0">
                                  {index + 1}
                                </div>
                                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                  {questionText}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Your reflection - the main content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
              <CardHeader className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-100 dark:bg-emerald-900/50">
                    <Heart className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-medium text-gray-900 dark:text-gray-100">
                      Your reflection
                    </CardTitle>
                    <p className="text-sm text-emerald-600 dark:text-emerald-400">
                      {entryData.content.trim().split(/\s+/).filter(word => word.length > 0).length} words
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-5 pb-5 pt-0">
                <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                  <div 
                    className="whitespace-pre-wrap text-gray-700 dark:text-gray-300 leading-relaxed"
                  >
                    {entryData.content}
                  </div>

                  {entryData.tags && entryData.tags.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Tag className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-500 dark:text-gray-400 mr-2">Tags:</span>
                        {entryData.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Insights Section */}
          <AIInsightsSection 
            entryId={entryData.id} 
            existingInsights={entryData.aiInsights} 
          />
        </div>
      </div>
    </div>
  );
}