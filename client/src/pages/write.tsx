import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePageTitle } from "@/hooks/usePageTitle";
import { trackJournal, trackEvent } from "@/lib/firebase";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Loader2, ArrowLeft, Save, CheckCircle2, RefreshCw, Sparkles, Maximize2, Minimize2, Lightbulb, ChevronDown, ChevronUp, MessageCircle, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useNavigationGuard } from "@/contexts/NavigationGuardContext";

const journalSchema = z.object({
  trigger: z.string().min(1, "Please describe what triggered this emotion").refine(
    (val) => val.length <= 140,
    "Please keep the trigger description to 140 characters or less"
  ),
  content: z.string().min(10, "Please write at least 10 characters").refine(
    (val) => val.trim().split(/\s+/).filter(word => word.length > 0).length <= 2000,
    "Please keep your response to 2000 words or less"
  ),
  tags: z.array(z.string()).optional(),
});

type JournalFormData = z.infer<typeof journalSchema>;

// Educational Section Component
interface EducationalSectionProps {
  emotion: string;
  intensity: number;
  trigger: string;
  promptData?: PromptResponse;
}

function EducationalSection({ emotion, intensity, trigger, promptData }: EducationalSectionProps) {
  const [isOpen, setIsOpen] = useState(true);

  // Use dynamic content from OpenAI or fallback to default
  const normalizeText = promptData?.context || `You're feeling ${emotion.toLowerCase()} about "${trigger}" and this emotional response carries important information. These feelings often reveal deeper patterns in how you navigate similar situations. Understanding this reaction can provide valuable insight into your inner world.`;

  const whatsHappening = promptData?.whatsHappening || `Your emotional system is activating protective mechanisms that likely developed to help you handle challenging situations. These responses might involve seeking validation, controlling outcomes, or creating distance. While these strategies may have been helpful before, they can sometimes limit authentic connection.`;

  const whyMatters = promptData?.whyThisMatters || `Exploring these emotional patterns helps you understand what drives your reactions. This awareness allows you to respond more consciously rather than automatically. Integration of these insights leads to greater emotional freedom and more authentic relationships.`;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="mb-8">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost" 
            className="w-full justify-between p-4 lg:p-6 h-auto hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 rounded-xl"
          >
            <div className="flex items-center gap-3 lg:gap-4 min-w-0 flex-1">
              <div className="flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-mystical-500 dark:bg-mystical-400 rounded-xl shadow-sm flex-shrink-0">
                <Lightbulb className="w-5 h-5 lg:w-6 lg:h-6 text-white dark:text-gray-900" />
              </div>
              <span className="text-gray-900 dark:text-gray-100 font-semibold text-base sm:text-lg lg:text-xl break-words min-w-0">
                Understanding Your Pattern
              </span>
            </div>
            <div className="flex-shrink-0">
              {isOpen ? (
                <ChevronUp className="w-4 h-4 lg:w-5 lg:h-5 text-gray-500 dark:text-gray-400 transition-transform duration-200" />
              ) : (
                <ChevronDown className="w-4 h-4 lg:w-5 lg:h-5 text-gray-500 dark:text-gray-400 transition-transform duration-200" />
              )}
            </div>
          </Button>
        </CollapsibleTrigger>

        <CollapsibleContent className="px-6 pb-6">
          <div className="space-y-4 pt-2">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm lg:text-base break-words overflow-wrap-anywhere">
              {normalizeText}
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2.5 h-2.5 bg-mystical-600 dark:bg-mystical-400 rounded-full flex-shrink-0"></div>
                  <h4 className="text-gray-900 dark:text-gray-100 font-semibold text-xs uppercase tracking-wider break-words">
                    What's happening
                  </h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm lg:text-base ml-6 break-words overflow-wrap-anywhere">
                  {whatsHappening}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2.5 h-2.5 bg-amber-500 rounded-full flex-shrink-0"></div>
                  <h4 className="text-gray-900 dark:text-gray-100 font-semibold text-xs uppercase tracking-wider break-words">
                    Why this matters
                  </h4>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm lg:text-base ml-6 break-words overflow-wrap-anywhere">
                  {whyMatters}
                </p>
              </div>
            </div>
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

interface PromptResponse {
  context: string;
  whatsHappening: string;
  whyThisMatters: string;
  questions: Array<{
    question: string;
    helperText: string;
  }>;
}

interface WritePageProps {
  emotion: string;
  intensity: number;
  trigger: string;
  generatedPrompt: PromptResponse;
  isEditing?: boolean;
  editingId?: number;
  existingContent?: string;
  existingTags?: string[];
}

export default function Write() {
  usePageTitle("Shadow Work Writing");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [currentPrompt, setCurrentPrompt] = useState<PromptResponse | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Global navigation guard for unsaved changes protection
  const { registerUnsavedChangesChecker } = useNavigationGuard();
  const [initialContent, setInitialContent] = useState<string>("");
  const [hasUserInteracted, setHasUserInteracted] = useState(true);

  // Get data from sessionStorage (passed from journal page)
  const sessionData = sessionStorage.getItem('journalSession');

  // Use useEffect for navigation instead of early return to avoid hooks rule violation
  useEffect(() => {
    if (!sessionData) {
      setLocation('/journal');
    }
  }, [sessionData, setLocation]);

  // Return null AFTER all hooks if no session data
  if (!sessionData) {
    return null;
  }

  const { emotion, intensity, trigger, generatedPrompt, isEditing, editingId, existingContent, existingTags }: WritePageProps = JSON.parse(sessionData);

  // Initialize current prompt
  useEffect(() => {
    if (generatedPrompt && !currentPrompt) {
      setCurrentPrompt(generatedPrompt);
    }
  }, []);

  // Initialize initial content for comparison
  useEffect(() => {
    setInitialContent(existingContent || "");
  }, [existingContent]);

  const form = useForm<JournalFormData>({
    resolver: zodResolver(journalSchema),
    defaultValues: {
      trigger: trigger,
      content: existingContent || "",
      tags: existingTags || [],
    },
  });

  const { watch } = form;
  const content = watch("content");

  // Calculate word count
  const wordCount = content ? content.trim().split(/\s+/).filter(word => word.length > 0).length : 0;

  // Check if there are unsaved changes
  const hasUnsavedChanges = useCallback(() => {
    // Show modal only if user has interacted with the textarea
    console.log('🔍 Checking unsaved changes:', { 
      hasUserInteracted,
      content: `"${content || ""}"`,
      shouldShowModal: hasUserInteracted
    });

    return hasUserInteracted;
  }, [hasUserInteracted, content]);

  // Register the unsaved changes checker with the global navigation guard
  useEffect(() => {
    console.log('📝 Registering unsaved changes checker on write page');
    console.log('📝 Current content for registration:', content);
    registerUnsavedChangesChecker(hasUnsavedChanges);

    // Test the checker immediately
    const testResult = hasUnsavedChanges();
    console.log('📝 Test checker result:', testResult);

    // Clean up when component unmounts
    return () => {
      console.log('📝 Cleaning up unsaved changes checker');
      registerUnsavedChangesChecker(() => false);
    };
  }, [hasUnsavedChanges, registerUnsavedChangesChecker, content]);

  // Handle keyboard shortcuts for full-screen mode
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isFullScreen) {
        setIsFullScreen(false);
      }
      if (event.key === 'F11') {
        event.preventDefault();
        setIsFullScreen(!isFullScreen);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFullScreen]);

  // Note: Auto-save is disabled in fullscreen mode - users must manually save from regular mode

  // Refresh prompt mutation
  const refreshPrompt = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/prompts/generate", {
        emotion,
        intensity,
        trigger,
        previousPrompts: currentPrompt ? [currentPrompt.context] : []
      });
      return response.json();
    },
    onSuccess: (newPrompt: PromptResponse) => {
      setCurrentPrompt(newPrompt);
      // Update sessionStorage with new prompt
      const updatedSession = {
        ...JSON.parse(sessionData),
        generatedPrompt: newPrompt
      };
      sessionStorage.setItem('journalSession', JSON.stringify(updatedSession));

      toast({
        title: "New questions generated",
        description: "Fresh journaling questions have been added to guide your reflection.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate a new prompt. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Save journal entry
  const saveEntry = useMutation({
    mutationFn: async (data: JournalFormData) => {
      console.log('🚀 MUTATION FUNCTION CALLED:', data);
      if (isEditing && editingId) {
        // Update existing entry
        const response = await apiRequest("PUT", `/api/journal-entries/${editingId}`, {
          emotion: emotion,
          intensity: intensity,
          trigger: trigger,
          generatedPrompt: currentPrompt || generatedPrompt,
          content: data.content,
          tags: data.tags || []
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to update journal entry');
        }

        return response.json();
      } else {
        // Create new entry
        const response = await apiRequest("POST", "/api/journal", {
          emotion: emotion,
          intensity: intensity,
          trigger: trigger,
          generatedPrompt: currentPrompt || generatedPrompt,
          content: data.content,
          tags: data.tags || []
        });

        if (!response.ok) {
          const errorData = await response.json();
          if (errorData.needsUpgrade) {
            throw new Error(errorData.message || 'Free tier limit reached. Upgrade to continue journaling.');
          }
          throw new Error(errorData.message || 'Failed to save journal entry');
        }

        return response.json();
      }
    },
    onSuccess: (savedEntry, variables) => {
      console.log('✅ SUCCESS CALLBACK TRIGGERED!', savedEntry);

      // Reset unsaved changes tracking since we just saved
      setInitialContent(variables.content);
      setHasUserInteracted(false);

      toast({
        title: isEditing ? "Entry Updated" : "Entry Saved",
        description: isEditing 
          ? "Your journal entry has been updated successfully."
          : "Your insights are being generated. Redirecting to your personalized analysis...",
      });

      // Invalidate all related queries to update dashboard and entries
      queryClient.invalidateQueries({ queryKey: ["/api/journal"] });
      queryClient.invalidateQueries({ queryKey: ["/api/journal-entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["/api/usage-stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/feature-access"] });

      // Clean up editing session data
      if (isEditing) {
        sessionStorage.removeItem('editingEntry');
        setLocation("/entries");
      } else {
        // For new entries, update the pending entry with real data
        const completedEntry = {
          ...savedEntry,
          emotion,
          intensity,
          trigger,
          prompt: currentPrompt || generatedPrompt,
          content: variables.content
        };

        // Replace pending entry with completed entry
        sessionStorage.removeItem('pendingJournalEntry');
        sessionStorage.setItem('completedJournalEntry', JSON.stringify(completedEntry));
        sessionStorage.removeItem('journalSession');
        console.log('🚀 UPDATED PENDING ENTRY WITH REAL DATA:', completedEntry);

        // Don't redirect here - we already did it immediately
      }
    },
    onError: (error: Error) => {
      console.log('❌ ERROR CALLBACK TRIGGERED!', error);
      // Clean up the error message to remove any JSON formatting
      let cleanMessage = error.message;
      try {
        // If the error message contains JSON, try to parse it
        if (cleanMessage.includes('{') && cleanMessage.includes('}')) {
          const jsonMatch = cleanMessage.match(/\{.*\}/);
          if (jsonMatch) {
            const errorData = JSON.parse(jsonMatch[0]);
            cleanMessage = errorData.message || cleanMessage;
          }
        }
      } catch {
        // If parsing fails, use the original message
      }

      const isUpgradeRequired = cleanMessage.includes('limit') || cleanMessage.includes('Upgrade') || cleanMessage.includes('free tier');

      toast({
        title: isUpgradeRequired ? "Upgrade Required" : "Error",
        description: isUpgradeRequired 
          ? cleanMessage 
          : (isEditing 
              ? "Failed to update your journal entry. Please try again."
              : "Failed to save your journal entry. Please try again."),
        variant: "destructive",
        action: isUpgradeRequired ? (
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setLocation('/settings?tab=subscription')}
            className="bg-white text-red-600 hover:bg-red-50 border-white"
          >
            Upgrade Now
          </Button>
        ) : undefined,
      });
    },
  });

  const onSubmit = (data: JournalFormData) => {
    console.log('📝 ONSUBMIT CALLED:', data);

    // For new entries, IMMEDIATELY navigate to view-entry
    if (!isEditing) {
      // Store the entry data that we're about to create
      const pendingEntry = {
        emotion,
        intensity,
        trigger,
        prompt: currentPrompt || generatedPrompt,
        content: data.content,
        id: Date.now(), // Temporary ID until real one comes back
        createdAt: new Date().toISOString() // Add proper timestamp
      };
      sessionStorage.setItem('pendingJournalEntry', JSON.stringify(pendingEntry));
      console.log('🚀 IMMEDIATELY REDIRECTING TO VIEW-ENTRY');
      setLocation("/view-entry");
    }

    saveEntry.mutate(data);
    console.log('📝 MUTATE CALLED');
  };

  const goBack = () => {
    // Store current content and preserve journal state
    sessionStorage.setItem('draftContent', content || '');

    // Preserve the journal state for when user returns
    const journalState = {
      emotion,
      intensity,
      trigger,
      generatedPrompt,
      draftContent: content || ''
    };
    sessionStorage.setItem('preservedJournalState', JSON.stringify(journalState));

    setLocation('/journal');
  };

  if (isFullScreen) {
    return (
      <>
        {/* Mobile-First Revolutionary Fullscreen */}
        <MobileFullscreenWriting
          form={form}
          onSubmit={onSubmit}
          goBack={goBack}
          saveEntry={saveEntry}
          isEditing={isEditing}
          content={content}
          wordCount={wordCount}
          setIsFullScreen={setIsFullScreen}
          promptData={currentPrompt || generatedPrompt}
          trigger={trigger}
        />

        {/* Desktop Fullscreen (unchanged) - Only shows on lg+ screens */}
        <div className="fixed inset-0 bg-background z-50 overflow-hidden hidden lg:block">
          {/* Toggle Button */}
          <div className="absolute top-6 right-6 z-10">
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={() => setIsFullScreen(false)}
              className="p-4 h-14 w-14 hover:bg-muted/80 hover:scale-105 transition-all duration-200 rounded-lg border border-border/20 hover:border-border/40"
            >
              <Minimize2 className="h-6 w-6" />
            </Button>
          </div>

          {/* Full Screen Layout with Questions and Writing */}
          <div className="h-screen flex flex-col lg:flex-row gap-4 lg:gap-8 p-4 lg:p-6 pt-16 lg:pt-20">
          {/* Questions Sidebar - Collapsible on mobile */}
          <div className="w-full lg:w-80 flex-shrink-0 overflow-y-auto lg:max-h-full max-h-64">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl">
                  <MessageCircle className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                </div>
                <h3 className="text-gray-900 dark:text-gray-100 text-xl font-semibold">
                  Reflect on these
                </h3>
              </div>

              <div className="space-y-5">
                {(() => {
                  let questionsToRender;

                  if (currentPrompt?.questions && Array.isArray(currentPrompt.questions)) {
                    questionsToRender = currentPrompt.questions;
                  } else if (generatedPrompt?.questions && Array.isArray(generatedPrompt.questions)) {
                    questionsToRender = generatedPrompt.questions;
                  } else if (generatedPrompt?.subquestions && Array.isArray(generatedPrompt.subquestions)) {
                    // Handle old format
                    const oldQuestions = generatedPrompt.subquestions;
                    // Convert old format to new format
                    questionsToRender = oldQuestions.map((q: string) => ({
                      question: q,
                      helperText: "Notice what arises."
                    }));
                  } else {
                    // Default questions if nothing is available
                    questionsToRender = [
                      {
                        question: "What physical sensations am I noticing in my body as I think about this situation?",
                        helperText: "Take time to scan your body and notice any tension, warmth, or other physical responses"
                      },
                      {
                        question: "What deeper patterns in my relationships or reactions might this experience be revealing to me?", 
                        helperText: "Consider how this situation connects to similar feelings or responses you've had in the past"
                      },
                      {
                        question: "How would I respond with gentle compassion if my closest friend was going through this exact experience?",
                        helperText: "Imagine the wise, caring words and perspective you would naturally offer someone you deeply love"
                      }
                    ];
                  }

                  return questionsToRender.map((questionItem: any, index: number) => {
                    // Extract strings safely
                    const questionText = typeof questionItem === 'string' ? questionItem : (questionItem?.question || 'What am I noticing about this feeling?');
                    const helperText = typeof questionItem === 'string' ? 'Take your time with this question.' : (questionItem?.helperText || 'Notice what comes up for you.');

                    return (
                      <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5 border border-gray-100 dark:border-gray-700">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-mystical-500 dark:bg-mystical-400 text-white dark:text-gray-900 rounded-lg flex items-center justify-center text-sm font-semibold">
                            {index + 1}
                          </div>
                          <div className="flex-1 space-y-2 min-w-0">
                            <p className="text-gray-900 dark:text-gray-100 font-medium text-sm lg:text-base leading-relaxed break-words overflow-wrap-anywhere">
                              {questionText}
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed break-words overflow-wrap-anywhere">
                              {helperText}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          </div>

          {/* Writing Area - Centered with Max Width */}
          <div className="flex-1 flex flex-col min-h-0 items-center">
            <div className="w-full max-w-4xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm h-full flex flex-col">
              <div className="bg-gray-50 dark:bg-gray-800 px-4 lg:px-6 py-3 lg:py-4 border-b border-gray-200 dark:border-gray-700">
                <h4 className="text-gray-900 dark:text-gray-100 text-base lg:text-lg font-semibold">Your reflection</h4>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 flex flex-col">
                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem className="flex-1 flex flex-col">
                        <FormControl>
                          <Textarea
                            {...field}
                            ref={textareaRef}
                            placeholder="Write freely here... explore your thoughts without judgment. You can address the questions or let your mind wander to whatever feels important."
                            className="flex-1 resize-none text-sm lg:text-base leading-relaxed p-4 lg:p-6 border-0 focus:border-0 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 transition-all duration-300 bg-transparent text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                            style={{
                              fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                              lineHeight: '1.7',
                              fontSize: 'inherit',
                              letterSpacing: '0.01em'
                            }}
                            onChange={(e) => {
                              const value = e.target.value;
                              const words = value.trim().split(/\s+/).filter(word => word.length > 0);

                              // Prevent typing beyond 2000 words
                              if (words.length > 2000) {
                                return;
                              }

                              const capitalizedValue = value.length > 0 ? value.charAt(0).toUpperCase() + value.slice(1) : value;
                              field.onChange(capitalizedValue);
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Footer */}
                  <div className="border-t border-gray-200 dark:border-gray-700 p-4 lg:p-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <span className={`text-xs lg:text-sm ${wordCount > 2000 ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
                      {wordCount}/2000 words
                    </span>

                    <div className="flex gap-2 lg:gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={goBack}
                        size="sm"
                        className="border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 flex-1 lg:flex-none"
                      >
                        <ArrowLeft className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2" />
                        Back
                      </Button>

                      <Button
                        type="submit"
                        disabled={saveEntry.isPending || !content || content.length < 10}
                        size="sm"
                        className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800 flex-1 lg:flex-none"
                      >
                        {saveEntry.isPending ? (
                          <>
                            <Loader2 className="mr-1 lg:mr-2 w-3 h-3 lg:w-4 lg:h-4 animate-spin" />
                            <span className="hidden lg:inline">Saving Entry...</span>
                            <span className="lg:hidden">Saving...</span>
                          </>
                        ) : isEditing ? (
                          <>
                            <Save className="mr-1 lg:mr-2 w-3 h-3 lg:w-4 lg:h-4" />
                            <span className="hidden lg:inline">Update Journal Entry</span>
                            <span className="lg:hidden">Update</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-1 lg:mr-2 w-3 h-3 lg:w-4 lg:h-4" />
                            <span className="hidden lg:inline">Finish and View AI Insights</span>
                            <span className="lg:hidden">Finish</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
        </>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={goBack}
            className="hover:bg-muted"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Emotion Selection
          </Button>
        </div>

        {/* Current Selection Summary - Mobile Optimized */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            {/* Mobile: Stacked Layout with Better Spacing */}
            <div className="flex flex-col gap-4 sm:hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-medium text-sm">Emotion:</span>
                  <Badge variant="outline" className="capitalize">{emotion}</Badge>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-medium text-sm">Intensity:</span>
                  <Badge variant="outline">{intensity}/10</Badge>
                </div>
              </div>
              <div className="space-y-2">
                <span className="font-medium text-sm">Trigger:</span>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                  <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed break-words">"{trigger}"</span>
                </div>
              </div>
            </div>

            {/* Desktop: Horizontal Layout */}
            <div className="hidden sm:flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <span className="font-medium">Emotion:</span>
                <Badge variant="outline" className="capitalize">{emotion}</Badge>
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-medium">Intensity:</span>
                <Badge variant="outline">{intensity}/10</Badge>
              </div>
              <div className="flex items-center space-x-2 min-w-0 flex-1">
                <span className="font-medium flex-shrink-0">Trigger:</span>
                <span className="text-muted-foreground italic break-words overflow-wrap-anywhere">"{trigger}"</span>
              </div>
            </div>
          </CardContent>
        </Card>



        {/* Journal Writing */}
        <Card className="border border-gray-200 dark:border-gray-700 shadow-sm bg-white dark:bg-gray-900">
          <CardHeader className="pb-4">
            <CardTitle className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-lg lg:text-xl">
              <span className="text-gray-900 dark:text-gray-100 font-semibold">Your Journal Entry</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => refreshPrompt.mutate()}
                  disabled={refreshPrompt.isPending}
                  className="text-xs border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 flex-shrink-0"
                >
                  {refreshPrompt.isPending ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin mr-1" />
                      <span className="hidden sm:inline">Generating...</span>
                      <span className="sm:hidden">New</span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-3 h-3 mr-1" />
                      <span className="hidden sm:inline">New Questions</span>
                      <span className="sm:hidden">New</span>
                    </>
                  )}
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">

            {/* Educational Section - Understanding Your Pattern */}
            <EducationalSection 
              emotion={emotion}
              intensity={intensity}
              trigger={trigger}
              promptData={currentPrompt || generatedPrompt}
            />

            {/* Questions Section - Mobile Optimized UX Design */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 mb-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center justify-center w-12h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                </div>
                <h3 className="text-gray-900 dark:text-gray-100 font-semibold text-xl break-words min-w-0">
                  Reflect on these as you write
                </h3>
              </div>

              <div className="space-y-5">
                {(() => {
                  // Handle both old and new prompt formats
                  const questions = currentPrompt?.questions || generatedPrompt.questions;
                  const oldQuestions = (generatedPrompt as any).subquestions;

                  let questionsToRender = [];

                  if (questions && Array.isArray(questions) && questions.length > 0) {
                    questionsToRender = questions;
                  } else if (oldQuestions && Array.isArray(oldQuestions) && oldQuestions.length > 0) {
                    // Convert old format to new format
                    questionsToRender = oldQuestions.map((q: string) => ({
                      question: q,
                      helperText: "Notice what arises."
                    }));
                  } else {
                    // Default questions if nothing is available
                    questionsToRender = [
                      {
                        question: "What physical sensations am I noticing in my body as I think about this situation?",
                        helperText: "Take time to scan your body and notice any tension, warmth, or other physical responses"
                      },
                      {
                        question: "What deeper patterns in my relationships or reactions might this experience be revealing to me?", 
                        helperText: "Consider how this situation connects to similar feelings or responses you've had in the past"
                      },
                      {
                        question: "How would I respond with gentle compassion if my closest friend was going through this exact experience?",
                        helperText: "Imagine the wise, caring words and perspective you would naturally offer someone you deeply love"
                      }
                    ];
                  }

                  return questionsToRender.map((questionItem: any, index: number) => {
                    // Extract strings safely
                    const questionText = typeof questionItem === 'string' ? questionItem : (questionItem?.question || 'What am I noticing about this feeling?');
                    const helperText = typeof questionItem === 'string' ? 'Take your time with this question.' : (questionItem?.helperText || 'Notice what comes up for you.');

                    return (
                      <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-5 border border-gray-100 dark:border-gray-700">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 bg-mystical-500 dark:bg-mystical-400 text-white dark:text-gray-900 rounded-lg flex items-center justify-center text-sm font-semibold">
                            {index + 1}
                          </div>
                          <div className="flex-1 space-y-2 min-w-0">
                            <p className="text-gray-900 dark:text-gray-100 font-medium text-sm lg:text-base leading-relaxed break-words overflow-wrap-anywhere">
                              {questionText}
                            </p>
                            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed break-words overflow-wrap-anywhere">
                              {helperText}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>

            {/* Your Reflection Section - Mobile Optimized */}
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden mb-8 lg:mb-8 shadow-sm">
              <div className="bg-gray-50 dark:bg-gray-800 px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h4 className="text-gray-900 dark:text-gray-100 text-lg font-semibold min-w-0 flex-1 mr-20">Your reflection</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFullScreen(true)}
                  className="p-3 h-10 w-10 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors rounded-lg flex-shrink-0"
                  title="Enter Focus Mode (F11)"
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="p-6 lg:p-5">
                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            {...field}
                            ref={textareaRef}
                            placeholder="Write freely here... explore your thoughts without judgment. You can address the questions above or let your mind wander to whatever feels important."
                            className={`${isFullScreen ? 'min-h-[calc(100vh-12rem)]' : 'min-h-[300px] lg:min-h-[400px]'} resize-none text-sm lg:text-base leading-relaxed p-4 lg:p-6 border-0 focus:border-0 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 transition-all duration-300 bg-transparent text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400`}
                            style={{
                              fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                              lineHeight: '1.7',
                              fontSize: 'inherit',
                              letterSpacing: '0.01em'
                            }}
                            onChange={(e) => {
                              const value = e.target.value;
                              const words = value.trim().split(/\s+/).filter(word => word.length > 0);

                              // Prevent typing beyond 2000 words
                              if (words.length > 2000) {
                                return;
                              }

                              const capitalizedValue = value.length > 0 ? value.charAt(0).toUpperCase() + value.slice(1) : value;
                              field.onChange(capitalizedValue);
                            }}
                          />
                        </FormControl>
                        {wordCount > 1800 && wordCount <= 2000 && (
                          <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">
                            You're approaching the word limit ({2000 - wordCount} words remaining).
                          </p>
                        )}
                        {wordCount > 2000 && (
                          <p className="text-sm text-red-500 mt-2">
                            Word limit exceeded. Please reduce your text to 2000 words or less.
                          </p>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Writing Section Footer */}
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between pt-3 lg:pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span className={`text-xs lg:text-sm ${wordCount > 2000 ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}>
                      {wordCount}/2000 words
                    </span>

                    <div className="flex gap-2 lg:gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={goBack}
                        size="sm"
                        className="flex-1 lg:flex-none"
                      >
                        <ArrowLeft className="w-3 h-3 lg:w-4 lg:h-4 mr-1 lg:mr-2" />
                        <span className="hidden lg:inline">Back</span>
                        <span className="lg:hidden">Back</span>
                      </Button>

                      <Button
                        type="submit"
                        disabled={saveEntry.isPending || !content || content.length < 10}
                        className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800 flex-1 lg:flex-none"
                        size="sm"
                      >
                        {saveEntry.isPending ? (
                          <>
                            <Loader2 className="mr-1 lg:mr-2 w-3 h-3 lg:w-4 lg:h-4 animate-spin" />
                            <span className="hidden lg:inline">Saving Entry...</span>
                            <span className="lg:hidden">Saving...</span>
                          </>
                        ) : isEditing ? (
                          <>
                            <Save className="mr-1 lg:mr-2 w-3 h-3 lg:w-4 lg:h-4" />
                            <span className="hidden lg:inline">Update Journal Entry</span>
                            <span className="lg:hidden">Update</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-1 lg:mr-2 w-3 h-3 lg:w-4 lg:h-4" />
                            <span className="hidden lg:inline">Finish and View AI Insights</span>
                            <span className="lg:hidden">Finish</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Clean footer */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-mystical-200/30 dark:border-mystical-700/30">
                    <div className="flex items-center gap-4">
                      <span className="text-mystical-600 dark:text-mystical-400 text-sm">
                        {wordCount} words
                      </span>
                      <span className="text-mystical-500 dark:text-mystical-500 text-sm">
                        Write at your own pace
                      </span>
                    </div>
                  </div>
                </form>
              </Form>
            </div>
          </CardContent>
        </Card>


      </div>
    </div>
  );
}

// Mobile-First Fullscreen Writing Experience - REVOLUTIONARY DESIGN
function MobileFullscreenWriting({ 
  form, 
  onSubmit, 
  goBack, 
  saveEntry, 
  isEditing, 
  content, 
  wordCount, 
  setIsFullScreen, 
  promptData, 
  trigger 
}: {
  form: any;
  onSubmit: any;
  goBack: any;
  saveEntry: any;
  isEditing: boolean;
  content: string;
  wordCount: number;
  setIsFullScreen: (value: boolean) => void;
  promptData?: PromptResponse;
  trigger: string;
}) {
  const [showQuestions, setShowQuestions] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Get questions from prompt data - handle both formats
  let questions: string[] = [];
  if (promptData?.questions && Array.isArray(promptData.questions)) {
    questions = promptData.questions.map((q: any) => typeof q === 'string' ? q : q.question || 'What am I noticing?');
  } else {
    questions = [
      "What am I noticing about this feeling?",
      "How does this reaction connect to past experiences?", 
      "What would I tell a friend experiencing this?"
    ];
  }

  const currentQuestion = questions[currentQuestionIndex] || questions[0];

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex flex-col lg:hidden">
      {/* Mobile Header */}
      <div className="flex-shrink-0 bg-gradient-to-r from-mystical-50 to-purple-50 dark:from-gray-800 dark:to-gray-850 border-b border-mystical-200/50 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setIsFullScreen(false)}
            className="p-2 h-9 w-9 hover:bg-mystical-100 dark:hover:bg-gray-700"
          >
            <Minimize2 className="h-4 w-4 text-mystical-600 dark:text-mystical-400" />
          </Button>

          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowQuestions(!showQuestions)}
              className="flex items-center gap-2 px-3 py-2 bg-mystical-100 dark:bg-gray-700 text-mystical-700 dark:text-mystical-300 rounded-lg"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="text-sm font-medium">Questions</span>
            </Button>

            <div className="flex items-center gap-1 text-xs text-mystical-600 dark:text-mystical-400">
              <span className={wordCount > 2000 ? 'text-red-500' : ''}>{wordCount}</span>
              <span>/2000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Questions Panel */}
      {showQuestions && (
        <div className="flex-shrink-0 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-850 border-b border-blue-200/50 dark:border-gray-700 px-4 py-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300">
                Reflection Questions
              </h4>
              <div className="flex items-center gap-1">
                {questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentQuestionIndex 
                        ? 'bg-blue-500' 
                        : 'bg-blue-200 dark:bg-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-blue-200/50 dark:border-gray-600">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-semibold">
                  {currentQuestionIndex + 1}
                </div>
                <p className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed flex-1">
                  {currentQuestion}
                </p>
              </div>
            </div>

            <div className="flex justify-between">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                disabled={currentQuestionIndex === 0}
                className="text-blue-600 dark:text-blue-400 text-xs"
              >
                Previous
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setCurrentQuestionIndex(Math.min(questions.length - 1, currentQuestionIndex + 1))}
                disabled={currentQuestionIndex === questions.length - 1}
                className="text-blue-600 dark:text-blue-400 text-xs"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Writing Area */}
      <div className="flex-1 flex flex-col p-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 flex flex-col">
            <div className="mb-4 p-3 bg-mystical-50 dark:bg-gray-800 rounded-lg border border-mystical-200/50 dark:border-gray-700">
              <p className="text-xs text-mystical-600 dark:text-mystical-400 leading-relaxed">
                <span className="font-medium">Exploring:</span> {trigger}
              </p>
            </div>

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem className="flex-1 flex flex-col">
                  <FormControl>
                    <Textarea
                      {...field}
                      ref={textareaRef}
                      placeholder="Write freely here... let your thoughts flow without judgment."
                      className="flex-1 resize-none border-0 bg-transparent text-base leading-relaxed p-4 focus:ring-0 focus:outline-none placeholder:text-gray-400 dark:placeholder:text-gray-500"
                      style={{ 
                        minHeight: 'calc(100vh - 240px)',
                        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                        lineHeight: '1.7'
                      }}
                      onChange={(e) => {
                              const value = e.target.value;
                              const words = value.trim().split(/\s+/).filter(word => word.length > 0);

                              // Prevent typing beyond 2000 words
                              if (words.length > 2000) {
                                return;
                              }

                              const capitalizedValue = value.length > 0 ? value.charAt(0).toUpperCase() + value.slice(1) : value;
                              field.onChange(capitalizedValue);
                            }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </div>

      {/* Action Bar */}
      <div className="flex-shrink-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            size="sm"
            className="flex-1"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <Button
            type="submit"
            onClick={form.handleSubmit(onSubmit)}
            disabled={saveEntry.isPending || !content || content.length < 10}
            className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800 flex-1"
            size="sm"
          >
            {saveEntry.isPending ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : isEditing ? (
              <>
                <Save className="mr-2 w-4 h-4" />
                Update
              </>
            ) : (
              <>
                <Sparkles className="mr-2 w-4 h-4" />
                Finish
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}