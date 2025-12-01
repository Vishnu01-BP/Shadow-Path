import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePageTitle } from "@/hooks/usePageTitle";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { ShimmerCard, ShimmerText, Shimmer, ShimmerButton } from "@/components/ui/shimmer";
import { 
  Loader2, 
  Heart, 
  Sparkles, 
  Flame, 
  CloudRain, 
  Zap, 
  AlertTriangle, 
  XCircle, 
  Frown, 
  CloudSnow, 
  Sun, 
  Eye, 
  ArrowUp, 
  UserMinus,
  Crown,
  CloudDrizzle,
  Star,
  Trash2,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";

const emotions = [
  { name: "joy", label: "Joy", icon: Sun, color: "bg-yellow-100 hover:bg-yellow-200 border-yellow-300 text-yellow-800 dark:bg-yellow-900/20 dark:hover:bg-yellow-900/40 dark:border-yellow-800 dark:text-yellow-400" },
  { name: "sadness", label: "Sadness", icon: CloudRain, color: "bg-blue-100 hover:bg-blue-200 border-blue-300 text-blue-800 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 dark:border-blue-800 dark:text-blue-400" },
  { name: "anger", label: "Anger", icon: Flame, color: "bg-red-100 hover:bg-red-200 border-red-300 text-red-800 dark:bg-red-900/20 dark:hover:bg-red-900/40 dark:border-red-800 dark:text-red-400" },
  { name: "fear", label: "Fear", icon: AlertTriangle, color: "bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-800 dark:bg-purple-900/20 dark:hover:bg-purple-900/40 dark:border-purple-800 dark:text-purple-400" },
  { name: "shame", label: "Shame", icon: XCircle, color: "bg-orange-100 hover:bg-orange-200 border-orange-300 text-orange-800 dark:bg-orange-900/20 dark:hover:bg-orange-900/40 dark:border-orange-800 dark:text-orange-400" },
  { name: "guilt", label: "Guilt", icon: Frown, color: "bg-pink-100 hover:bg-pink-200 border-pink-300 text-pink-800 dark:bg-pink-900/20 dark:hover:bg-pink-900/40 dark:border-pink-800 dark:text-pink-400" },
  { name: "disgust", label: "Disgust", icon: Trash2, color: "bg-green-100 hover:bg-green-200 border-green-300 text-green-800 dark:bg-green-900/20 dark:hover:bg-green-900/40 dark:border-green-800 dark:text-green-400" },
  { name: "surprise", label: "Surprise", icon: Zap, color: "bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-800 dark:bg-amber-900/20 dark:hover:bg-amber-900/40 dark:border-amber-800 dark:text-amber-400" },
  { name: "love", label: "Love", icon: Heart, color: "bg-rose-100 hover:bg-rose-200 border-rose-300 text-rose-800 dark:bg-rose-900/20 dark:hover:bg-rose-900/40 dark:border-rose-800 dark:text-rose-400" },
  { name: "envy", label: "Envy", icon: Eye, color: "bg-emerald-100 hover:bg-emerald-200 border-emerald-300 text-emerald-800 dark:bg-emerald-900/20 dark:hover:bg-emerald-900/40 dark:border-emerald-800 dark:text-emerald-400" },
  { name: "pride", label: "Pride", icon: Crown, color: "bg-violet-100 hover:bg-violet-200 border-violet-300 text-violet-800 dark:bg-violet-900/20 dark:hover:bg-violet-900/40 dark:border-violet-800 dark:text-violet-400" },
  { name: "grief", label: "Grief", icon: CloudDrizzle, color: "bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800 dark:bg-slate-900/20 dark:hover:bg-slate-900/40 dark:border-slate-800 dark:text-slate-400" },
  { name: "loneliness", label: "Loneliness", icon: UserMinus, color: "bg-indigo-100 hover:bg-indigo-200 border-indigo-300 text-indigo-800 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/40 dark:border-indigo-800 dark:text-indigo-400" },
  { name: "hope", label: "Hope", icon: Star, color: "bg-cyan-100 hover:bg-cyan-200 border-cyan-300 text-cyan-800 dark:bg-cyan-900/20 dark:hover:bg-cyan-900/40 dark:border-cyan-800 dark:text-cyan-400" },
  { name: "frustration", label: "Frustration", icon: CloudSnow, color: "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-800 dark:bg-gray-900/20 dark:hover:bg-gray-900/40 dark:border-gray-800 dark:text-gray-400" },
];

interface PromptResponse {
  prompt: string;
  subquestions: string[];
  steps?: {
    step: number;
    title: string;
    instruction: string;
    questions: string[];
  }[];
}

export default function Journal() {
  usePageTitle("Shadow Work Journal");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [selectedEmotion, setSelectedEmotion] = useState<string>("");
  const [intensity, setIntensity] = useState<number[]>([5]);
  const [trigger, setTrigger] = useState<string>("");
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState<number | null>(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [originalData, setOriginalData] = useState<{emotion: string, intensity: number, trigger: string} | null>(null);
  const [preservedPrompt, setPreservedPrompt] = useState<PromptResponse | null>(null);
  const [originalPromptData, setOriginalPromptData] = useState<{emotion: string, intensity: number, trigger: string} | null>(null);
  const [originalPrompt, setOriginalPrompt] = useState<PromptResponse | null>(null);

  // Calculate word count for trigger
  const triggerCharCount = trigger.length;

  // Check for editing mode or restore previous selections
  useEffect(() => {
    // Reset edit mode state first
    setIsEditMode(false);
    setEditingEntryId(null);
    setOriginalData(null);


    // Check if editing an existing entry - this should only be set when explicitly editing
    const editingData = sessionStorage.getItem('editingEntry');
    if (editingData) {
      try {
        const { id, emotion, intensity: savedIntensity, trigger: savedTrigger } = JSON.parse(editingData);
        // Only set edit mode if we have a valid entry ID
        if (id && typeof id === 'number') {
          setIsEditMode(true);
          setEditingEntryId(id);
          setSelectedEmotion(emotion);
          setIntensity([savedIntensity]);
          setTrigger(savedTrigger);
          setOriginalData({ emotion, intensity: savedIntensity, trigger: savedTrigger });
          return;
        }
      } catch (error) {
        // If parsing fails, clear invalid editing data
        sessionStorage.removeItem('editingEntry');
      }
    }

    // Check if returning from write page with preserved state (this is NOT edit mode)
    const preservedState = sessionStorage.getItem('preservedJournalState');
    if (preservedState) {
      try {
        const { emotion, intensity: savedIntensity, trigger: savedTrigger, generatedPrompt } = JSON.parse(preservedState);
        setSelectedEmotion(emotion);
        setIntensity([savedIntensity]);
        setTrigger(savedTrigger);
        setPreservedPrompt(generatedPrompt);
        // Store original prompt data for comparison
        setOriginalPromptData({ emotion, intensity: savedIntensity, trigger: savedTrigger });
        // Store original prompt for restoration
        setOriginalPrompt(generatedPrompt);
        // Remove the preserved state since we've restored it
        sessionStorage.removeItem('preservedJournalState');
        return;
      } catch (error) {
        // If parsing fails, clear invalid preserved state
        sessionStorage.removeItem('preservedJournalState');
      }
    }

    // If not editing or restoring, clear any previous journal session data to start fresh
    sessionStorage.removeItem('journalSession');

    // Clear any draft content from previous sessions
    const draftContent = sessionStorage.getItem('draftContent');
    if (draftContent) {
      sessionStorage.removeItem('draftContent');
    }
  }, []);

  // Detect changes in edit mode to require prompt regeneration
  useEffect(() => {
    if (isEditMode && originalData) {
      const currentData = {
        emotion: selectedEmotion,
        intensity: intensity[0],
        trigger: trigger
      };

      const hasDataChanged = 
        currentData.emotion !== originalData.emotion ||
        currentData.intensity !== originalData.intensity ||
        currentData.trigger !== originalData.trigger;

      setHasChanges(hasDataChanged);
    }
  }, [selectedEmotion, intensity, trigger, isEditMode, originalData]);

  // Check if current inputs match original prompt data to determine if we should show both options
  const inputsMatchOriginal = originalPromptData && 
    selectedEmotion === originalPromptData.emotion &&
    intensity[0] === originalPromptData.intensity &&
    trigger === originalPromptData.trigger;

  // Manage preserved prompt based on input state
  useEffect(() => {
    if (originalPromptData && originalPrompt) {
      if (inputsMatchOriginal && !preservedPrompt) {
        // Restore preserved prompt when inputs revert to original
        setPreservedPrompt(originalPrompt);
      } else if (!inputsMatchOriginal && preservedPrompt) {
        // Clear preserved prompt when inputs change from original
        setPreservedPrompt(null);
      }
    }
  }, [selectedEmotion, intensity, trigger, originalPromptData, originalPrompt, inputsMatchOriginal, preservedPrompt]);

  // Get user's latest assessment for archetype
  const { data: assessment } = useQuery<{
    archetype: string;
    integrationScore: number;
  }>({
    queryKey: ["/api/assessments/latest"],
  });

  // Generate AI prompt or navigate to editing
  const continueWithPreservedPrompt = () => {
    if (!preservedPrompt) return;

    const sessionData = {
      emotion: selectedEmotion,
      intensity: intensity[0],
      trigger: trigger,
      generatedPrompt: preservedPrompt
    };

    sessionStorage.setItem('journalSession', JSON.stringify(sessionData));
    setLocation('/write');
  };

  const generatePrompt = async () => {
    if (!selectedEmotion || !trigger.trim() || triggerCharCount > 140) {
      toast({
        title: "Missing Information",
        description: "Please select an emotion and describe what triggered this feeling (140 characters or less).",
        variant: "destructive",
      });
      return;
    }

    // If in edit mode and no changes, use existing prompt data
    if (isEditMode && !hasChanges) {
      const editingData = sessionStorage.getItem('editingEntry');
      if (editingData) {
        const data = JSON.parse(editingData);
        sessionStorage.setItem('journalSession', JSON.stringify({
          emotion: selectedEmotion,
          intensity: intensity[0],
          trigger: trigger,
          generatedPrompt: data.generatedPrompt,
          isEditing: true,
          editingId: editingEntryId,
          existingContent: data.content,
          existingTags: data.tags
        }));
        setLocation('/write');
        return;
      }
    }

    // Generate new prompt (for new entry or edited entry with changes)
    setIsGeneratingPrompt(true);
    // Clear any preserved prompt since we're generating a new one
    setPreservedPrompt(null);
    try {
      const response = await apiRequest("POST", "/api/prompts/generate", {
        emotion: selectedEmotion,
        intensity: intensity[0],
        trigger: trigger
      });
      const promptData: PromptResponse = await response.json();

      // Store original prompt data for future comparison
      setOriginalPromptData({
        emotion: selectedEmotion,
        intensity: intensity[0],
        trigger: trigger
      });
      // Store original prompt for restoration
      setOriginalPrompt(promptData);

      // Store session data and navigate to write page
      const sessionData: any = {
        emotion: selectedEmotion,
        intensity: intensity[0],
        trigger: trigger,
        generatedPrompt: promptData
      };

      // If editing with changes, preserve edit context and existing content
      if (isEditMode && hasChanges) {
        const editingData = sessionStorage.getItem('editingEntry');
        if (editingData) {
          const data = JSON.parse(editingData);
          sessionData.isEditing = true;
          sessionData.editingId = editingEntryId;
          sessionData.existingContent = data.content;
          sessionData.existingTags = data.tags;
        }
      }

      sessionStorage.setItem('journalSession', JSON.stringify(sessionData));
      setLocation('/write');
    } catch (error) {
      toast({
        title: "Failed to Generate Prompt",
        description: "There was an error generating your therapeutic prompt. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingPrompt(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">
            {isEditMode ? "Edit Journal Entry" : "Shadow Work Journal"}
          </h1>
          <p className="text-muted-foreground text-lg">
            {isEditMode 
              ? "Modify your emotion, trigger, or generate a new prompt for your entry."
              : "Begin your therapeutic journey with guided prompts tailored to your emotional state."
            }
          </p>
        </div>

        {/* Step 1: Emotion Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-mystical-600" />
              <span>How are you feeling right now?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
              {emotions.map((emotion) => (
                <Button
                  key={emotion.name}
                  variant="outline"
                  onClick={() => setSelectedEmotion(emotion.name)}
                  className={`h-auto p-4 border-2 transition-all ${
                    selectedEmotion === emotion.name
                      ? `${emotion.color} border-current shadow-md`
                      : "hover:bg-muted"
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <emotion.icon className="w-5 h-5" />
                    <span className="font-medium text-sm">{emotion.label}</span>
                  </div>
                </Button>
              ))}
            </div>

            {selectedEmotion && (
              <div className="space-y-4">
                <div>
                  <Label className="text-base font-medium mb-4 block">
                    Intensity Level: {intensity[0]}/10
                  </Label>
                  <Slider
                    value={intensity}
                    onValueChange={setIntensity}
                    max={10}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>Mild</span>
                    <span>Moderate</span>
                    <span>Intense</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <Label htmlFor="trigger" className="text-base font-medium">
                        What triggered this feeling?
                      </Label>
                      <span className={`text-sm ${triggerCharCount > 140 ? 'text-red-500' : 'text-muted-foreground'}`}>
                        {triggerCharCount}/140 characters
                      </span>
                    </div>
                    <Input
                      id="trigger"
                      placeholder="What triggered this feeling..."
                      value={trigger}
                      onChange={(e) => {
                        const value = e.target.value;
                        const capitalizedValue = value.length > 0 ? value.charAt(0).toUpperCase() + value.slice(1) : value;
                        setTrigger(capitalizedValue);
                      }}
                      className={triggerCharCount > 140 ? 'border-red-500' : ''}
                    />
                    {triggerCharCount > 140 && (
                      <p className="text-sm text-red-500 mt-1">
                        Please keep your description to 140 characters or less.
                      </p>
                    )}
                  </div>

                  {preservedPrompt && inputsMatchOriginal ? (
                    <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3">
                      <Button
                        onClick={continueWithPreservedPrompt}
                        variant="outline"
                        className="border-mystical-300 text-mystical-700 hover:bg-mystical-50 dark:border-mystical-600 dark:text-mystical-300 dark:hover:bg-mystical-900/20"
                      >
                        <ArrowRight className="mr-2 w-4 h-4" />
                        Use Existing Prompt
                      </Button>
                      <Button
                        onClick={generatePrompt}
                        disabled={isGeneratingPrompt || !trigger.trim() || triggerCharCount > 140}
                        className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800"
                      >
                        {isGeneratingPrompt ? (
                          <>
                            <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Sparkles className="mr-2 w-4 h-4" />
                            Generate New Prompt
                          </>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={generatePrompt}
                      disabled={isGeneratingPrompt || !trigger.trim() || triggerCharCount > 140}
                      className="w-full bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800"
                    >
                      {isGeneratingPrompt ? (
                        <>
                          <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                          Generating Shadow Work Prompt...
                        </>
                      ) : isEditMode && hasChanges ? (
                        <>
                          <Sparkles className="mr-2 w-4 h-4" />
                          Generate New Prompt & Continue Edit
                        </>
                      ) : isEditMode ? (
                        <>
                          <Sparkles className="mr-2 w-4 h-4" />
                          Continue to Edit Entry
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2 w-4 h-4" />
                          Generate Personalized Prompt
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}