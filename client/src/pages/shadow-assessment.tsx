import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { usePageTitle } from "@/hooks/usePageTitle";
import { trackAssessment, trackEvent } from "@/lib/firebase";
import { ArrowLeft, ArrowRight, CheckCircle, Brain, Heart, Users, Scale, Eye, BookOpen } from "lucide-react";

// Assessment questions with visceral, specific content (5 questions each for 30 total)
const assessmentQuestions = [
  // Self-Awareness (5 questions)
  {
    dimension: "selfAwareness",
    title: "Self-Awareness",
    icon: Brain,
    question: "When someone criticizes me, I immediately feel my chest tighten and jaw clench",
  },
  {
    dimension: "selfAwareness",
    title: "Self-Awareness", 
    icon: Brain,
    question: "I catch myself doing the same self-sabotaging things my mother/father used to do",
  },
  {
    dimension: "selfAwareness",
    title: "Self-Awareness",
    icon: Brain,
    question: "There are parts of my personality that I'm ashamed to let others see",
  },
  {
    dimension: "selfAwareness",
    title: "Self-Awareness",
    icon: Brain,
    question: "I can feel my 8-year-old self's wounds showing up in my adult relationships",
  },
  {
    dimension: "selfAwareness",
    title: "Self-Awareness",
    icon: Brain,
    question: "I lie to myself about things I don't want to face",
  },
  
  // Emotional Regulation (5 questions)
  {
    dimension: "emotionalRegulation",
    title: "Emotional Regulation",
    icon: Heart,
    question: "When grief hits me, I let it move through my body instead of numbing out with distractions",
  },
  {
    dimension: "emotionalRegulation",
    title: "Emotional Regulation",
    icon: Heart,
    question: "I can feel rage burning in my chest without lashing out or shutting down",
  },
  {
    dimension: "emotionalRegulation",
    title: "Emotional Regulation",
    icon: Heart,
    question: "When shame floods my system, I don't spiral into self-attack",
  },
  {
    dimension: "emotionalRegulation",
    title: "Emotional Regulation",
    icon: Heart,
    question: "I let myself cry ugly tears when I need to, without apologizing",
  },
  {
    dimension: "emotionalRegulation",
    title: "Emotional Regulation",
    icon: Heart,
    question: "I can hold my terror without needing someone else to fix it for me",
  },

  // Relationship Integration (5 questions)
  {
    dimension: "relationshipIntegration",
    title: "Relationship Integration",
    icon: Users,
    question: "I don't lose myself trying to be what my partner needs me to be",
  },
  {
    dimension: "relationshipIntegration",
    title: "Relationship Integration",
    icon: Users,
    question: "I can say 'no' to someone I love without my stomach churning with guilt",
  },
  {
    dimension: "relationshipIntegration",
    title: "Relationship Integration",
    icon: Users,
    question: "When conflict arises, I don't go silent or explode—I stay present",
  },
  {
    dimension: "relationshipIntegration",
    title: "Relationship Integration",
    icon: Users,
    question: "I can admit when I've been jealous, controlling, or manipulative",
  },
  {
    dimension: "relationshipIntegration",
    title: "Relationship Integration",
    icon: Users,
    question: "When someone points out my harmful behavior, I don't immediately get defensive",
  },

  // Inner Critic Work (5 questions)
  {
    dimension: "innerCriticWork",
    title: "Inner Critic Work",
    icon: Scale,
    question: "The voice in my head doesn't constantly tell me I'm not good enough",
  },
  {
    dimension: "innerCriticWork",
    title: "Inner Critic Work",
    icon: Scale,
    question: "When I mess up, I don't replay it obsessively or call myself stupid",
  },
  {
    dimension: "innerCriticWork",
    title: "Inner Critic Work",
    icon: Scale,
    question: "I don't need everything to be flawless to feel worthy of love",
  },
  {
    dimension: "innerCriticWork",
    title: "Inner Critic Work",
    icon: Scale,
    question: "I notice when my inner critic is being vicious and can intervene",
  },
  {
    dimension: "innerCriticWork",
    title: "Inner Critic Work",
    icon: Scale,
    question: "I can feel proud of my achievements without immediately finding flaws",
  },

  // Projection Awareness (5 questions)
  {
    dimension: "projectionAwareness",
    title: "Projection Awareness",
    icon: Eye,
    question: "When I'm disgusted by someone's behavior, I can find that same trait lurking in me",
  },
  {
    dimension: "projectionAwareness",
    title: "Projection Awareness",
    icon: Eye,
    question: "I catch myself blaming others for feelings that actually live inside me",
  },
  {
    dimension: "projectionAwareness",
    title: "Projection Awareness",
    icon: Eye,
    question: "I notice when I'm creating stories about what others are thinking or feeling",
  },
  {
    dimension: "projectionAwareness",
    title: "Projection Awareness",
    icon: Eye,
    question: "When someone triggers me intensely, I ask what they're reflecting back about me",
  },
  {
    dimension: "projectionAwareness",
    title: "Projection Awareness",
    icon: Eye,
    question: "I can own the parts of myself I've been rejecting through judging others",
  },

  // Integration Practices (5 questions)
  {
    dimension: "integrationPractices",
    title: "Integration Practices",
    icon: BookOpen,
    question: "I regularly write about the uncomfortable truths I'd rather avoid",
  },
  {
    dimension: "integrationPractices",
    title: "Integration Practices",
    icon: BookOpen,
    question: "I track my emotional triggers and look for the deeper wounds underneath",
  },
  {
    dimension: "integrationPractices",
    title: "Integration Practices",
    icon: BookOpen,
    question: "I sit with difficult emotions instead of immediately trying to solve or escape them",
  },
  {
    dimension: "integrationPractices",
    title: "Integration Practices",
    icon: BookOpen,
    question: "I actively seek feedback about my blind spots, even when it stings",
  },
  {
    dimension: "integrationPractices",
    title: "Integration Practices",
    icon: BookOpen,
    question: "I notice my body's signals and what they're trying to tell me about my emotional state",
  }
];

const dimensionInfo = {
  selfAwareness: { title: "Self-Awareness", description: "Ability to recognize and name shadow traits" },
  emotionalRegulation: { title: "Emotional Regulation", description: "Capacity to sit with and process difficult emotions" },
  relationshipIntegration: { title: "Relationship Integration", description: "How shadows affect connection, boundaries, and communication" },
  innerCriticWork: { title: "Inner Critic Work", description: "Presence of perfectionism, self-judgment, and shame" },
  projectionAwareness: { title: "Projection Awareness", description: "Ability to notice when they externalize their disowned traits" },
  integrationPractices: { title: "Integration Practices", description: "Frequency of journaling, reflection, and ownership of emotions" }
};

const getScoreInterpretation = (score: number) => {
  if (score <= 40) return { stage: "Early Stage", color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400" };
  if (score <= 70) return { stage: "Developing", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400" };
  if (score <= 90) return { stage: "Integrated", color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400" };
  return { stage: "Alchemizing", color: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400" };
};

const getRecommendedFocus = (dimensionId: string, score: number) => {
  const recommendations: Record<string, Record<string, string>> = {
    selfAwareness: {
      early: "Start a daily check-in practice. Ask yourself: 'What am I feeling right now and what triggered it?'",
      developing: "Practice naming emotions as they arise. Notice patterns in your triggers and reactions.",
      integrated: "Explore deeper layers of unconscious patterns. Consider working with dreams or therapy.",
      alchemizing: "Mentor others in self-awareness. Share your insights and continue refining your understanding."
    },
    emotionalRegulation: {
      early: "Begin with simple breathing exercises when emotions feel overwhelming. Practice the pause.",
      developing: "Learn to sit with uncomfortable emotions for short periods. Notice without judgment.",
      integrated: "Develop advanced emotional processing skills. Practice expressing emotions clearly.",
      alchemizing: "Help others learn emotional regulation. Model healthy emotional expression."
    },
    relationshipIntegration: {
      early: "Practice saying 'no' to small requests. Start setting simple boundaries.",
      developing: "Work on staying present during conflict. Practice 'I' statements instead of 'you' statements.",
      integrated: "Deepen intimacy by sharing vulnerabilities. Take on more challenging relationship dynamics.",
      alchemizing: "Guide others in relationship skills. Model authentic, boundaried connection."
    },
    innerCriticWork: {
      early: "Notice your self-talk. When you catch criticism, try rephrasing with kindness.",
      developing: "Challenge perfectionist thoughts. Practice 'good enough' mindset in low-stakes situations.",
      integrated: "Develop a loving internal voice. Practice celebrating imperfect progress.",
      alchemizing: "Help others transform their inner critic. Share your journey of self-compassion."
    },
    projectionAwareness: {
      early: "When you judge others, ask: 'How might this also be true of me?'",
      developing: "Notice patterns in your judgments. Practice taking responsibility for your reactions.",
      integrated: "Quickly catch and reclaim projections. Use them as doorways to self-discovery.",
      alchemizing: "Help others recognize their projections. Model ownership and curiosity."
    },
    integrationPractices: {
      early: "Start with 5 minutes of daily reflection. Write down one feeling and one trigger each day.",
      developing: "Establish regular journaling or therapy. Commit to consistent self-work practices.",
      integrated: "Deepen your practices with shadow work, dreamwork, or somatic approaches.",
      alchemizing: "Create practices that serve your community. Teach others integration techniques."
    }
  };

  const stageKey = score <= 40 ? 'early' : score <= 70 ? 'developing' : score <= 90 ? 'integrated' : 'alchemizing';
  return recommendations[dimensionId]?.[stageKey] || "Continue developing awareness in this area.";
};

export default function ShadowAssessment() {
  usePageTitle("Shadow Integration Assessment");
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState<any>(null);

  const totalQuestions = assessmentQuestions.length;
  const answeredCount = responses.filter(r => r !== undefined).length;
  const progress = (answeredCount / totalQuestions) * 100;
  const currentQuestion = assessmentQuestions[currentQuestionIndex];

  const handleResponse = (value: number) => {
    const newResponses = [...responses];
    newResponses[currentQuestionIndex] = value;
    setResponses(newResponses);
  };

  const canAdvance = responses[currentQuestionIndex] !== undefined;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    setCurrentQuestionIndex(prev => prev - 1);
  };

  const calculateResults = async () => {
    setIsSubmitting(true);
    
    try {
      // Calculate scores for each dimension
      const dimensionScores: Record<string, number> = {};
      const dimensions = ['selfAwareness', 'emotionalRegulation', 'relationshipIntegration', 'innerCriticWork', 'projectionAwareness', 'integrationPractices'];
      
      dimensions.forEach((dimension, dimIndex) => {
        const startIndex = dimIndex * 5; // 5 questions per dimension
        const dimResponses = responses.slice(startIndex, startIndex + 5);
        const average = dimResponses.reduce((sum, val) => sum + val, 0) / dimResponses.length;
        dimensionScores[dimension] = Math.round(((average - 1) / 5) * 100); // Convert 1-6 scale to 0-100%
      });

      // Calculate overall score
      const overallScore = Math.round(
        Object.values(dimensionScores).reduce((sum, score) => sum + score, 0) / Object.values(dimensionScores).length
      );

      // Prepare responses in the format expected by the database
      const responsesByDimension: Record<string, number[]> = {};
      dimensions.forEach((dimension, dimIndex) => {
        const startIndex = dimIndex * 5;
        responsesByDimension[dimension] = responses.slice(startIndex, startIndex + 5);
      });

      // Save to database
      const assessmentData = {
        selfAwarenessScore: dimensionScores.selfAwareness,
        emotionalRegulationScore: dimensionScores.emotionalRegulation,
        relationshipIntegrationScore: dimensionScores.relationshipIntegration,
        innerCriticWorkScore: dimensionScores.innerCriticWork,
        projectionAwarenessScore: dimensionScores.projectionAwareness,
        integrationPracticesScore: dimensionScores.integrationPractices,
        overallScore,
        responses: responsesByDimension
      };

      await apiRequest("POST", "/api/shadow-assessment", assessmentData);

      // Redirect to results page instead of showing inline results
      setLocation('/assessment-results');

    } catch (error: any) {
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
          : "Failed to save assessment results. Please try again.",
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
    } finally {
      setIsSubmitting(false);
    }
  };

  if (results) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-mystical-600 to-mystical-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Your Shadow Integration Assessment</h1>
            <p className="text-muted-foreground text-lg">Complete analysis of your shadow work journey</p>
          </div>

          {/* Overall Score */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-6xl font-bold gradient-text mb-2">{results.overallScore}%</div>
                <Badge className={`${results.overallInterpretation.color} text-lg px-4 py-2 mb-4`}>
                  {results.overallInterpretation.stage}
                </Badge>
                <h2 className="text-2xl font-semibold mb-2">Overall Shadow Integration Level</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  {results.overallScore <= 40 && "You're at the beginning of your shadow work journey. This is a powerful time of discovery and awakening to unconscious patterns."}
                  {results.overallScore > 40 && results.overallScore <= 70 && "You're actively developing your shadow integration skills. You have awareness and are building healthy practices."}
                  {results.overallScore > 70 && results.overallScore <= 90 && "You've achieved significant integration of your shadow material. You're becoming a whole, authentic person."}
                  {results.overallScore > 90 && "You've reached an advanced level of shadow integration and are likely helping others on their journey."}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Dimension Results */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {Object.entries(dimensionInfo).map(([dimensionKey, info]) => {
              const score = results.dimensionScores[dimensionKey];
              const interpretation = getScoreInterpretation(score);
              const iconMap = {
                selfAwareness: Brain,
                emotionalRegulation: Heart,
                relationshipIntegration: Users,
                innerCriticWork: Scale,
                projectionAwareness: Eye,
                integrationPractices: BookOpen
              };
              const IconComponent = iconMap[dimensionKey as keyof typeof iconMap];
              
              return (
                <Card key={dimensionKey} className="bg-white dark:bg-gray-900">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-mystical-600" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{info.title}</CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className={`${interpretation.color} text-sm`}>
                            {interpretation.stage}
                          </Badge>
                          <span className="text-lg font-semibold">{score}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{info.description}</p>
                    <div className="bg-muted/50 rounded-lg p-3">
                      <h4 className="font-medium text-sm mb-2">Recommended Focus:</h4>
                      <p className="text-sm text-muted-foreground">
                        {score <= 40 ? "Begin developing awareness in this area through daily practice." : 
                         score <= 70 ? "Continue building skills with focused attention and consistency." : 
                         "Maintain your strong foundation while helping others in their growth."}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <Card className="bg-gradient-to-r from-mystical-50 to-mystical-100 dark:from-mystical-950/20 dark:to-mystical-900/20">
            <CardContent className="pt-6 text-center">
              <h3 className="text-2xl font-bold mb-4">Begin Your Shadow Work Journey</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Now that you understand your shadow integration level, it's time to put this awareness into practice. 
                Start journaling, reflecting, and processing your emotions with our guided shadow work tools.
              </p>
              <Button 
                onClick={() => {
                  // Clear all session data to ensure fresh new entry
                  sessionStorage.removeItem('editingEntry');
                  sessionStorage.removeItem('journalSession');
                  sessionStorage.removeItem('preservedJournalState');
                  sessionStorage.removeItem('draftContent');
                  setLocation('/journal');
                }}
                className="bg-gradient-to-r from-mystical-600 to-mystical-700 hover:from-mystical-700 hover:to-mystical-800 text-lg px-8 py-3"
              >
                Start Shadow Work Journaling
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const IconComponent = currentQuestion.icon;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => setLocation('/')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 px-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-mystical-600 rounded-lg flex items-center justify-center">
              <IconComponent className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            Shadow Integration Assessment
          </h1>
          <p className="text-mystical-600 dark:text-mystical-400 font-medium text-lg mb-2">
            {currentQuestion.title}
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </p>
          
          {/* Progress Bar */}
          <div className="mt-8 max-w-md mx-auto">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-mystical-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {Math.round(progress)}% complete
            </p>
          </div>
        </div>

        {/* Question Card */}
        <Card className="max-w-2xl mx-auto mb-12 shadow-xl border-0 bg-white dark:bg-gray-900">
          <CardContent className="px-8 py-12">
            {/* Question */}
            <div className="text-center mb-12">
              <p className="text-xl font-medium text-gray-900 dark:text-gray-100 leading-relaxed max-w-lg mx-auto">
                {currentQuestion.question}
              </p>
            </div>
            
            {/* Animated Scale */}
            <div className="space-y-8">
              <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                How true is this for you?
              </p>
              
              {/* Scale Points */}
              <div className="flex justify-between items-center max-w-lg mx-auto">
                {[
                  { value: 1, label: "Never" },
                  { value: 2, label: "Rarely" },
                  { value: 3, label: "Sometimes" },
                  { value: 4, label: "Often" },
                  { value: 5, label: "Usually" },
                  { value: 6, label: "Always" }
                ].map((option) => (
                  <div key={option.value} className="flex flex-col items-center space-y-3">
                    <button
                      onClick={() => handleResponse(option.value)}
                      className={`w-12 h-12 rounded-full border-2 transition-all duration-300 hover:scale-110 ${
                        responses[currentQuestionIndex] === option.value
                          ? 'bg-mystical-600 border-mystical-600 shadow-xl scale-125 text-white'
                          : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-mystical-400 hover:shadow-lg'
                      }`}
                    >
                      <span className="text-sm font-medium">
                        {option.value}
                      </span>
                    </button>
                    <Label 
                      className="text-xs text-gray-600 dark:text-gray-400 cursor-pointer hover:text-mystical-600 text-center"
                      onClick={() => handleResponse(option.value)}
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
              
              {/* Selected Value Display */}
              {responses[currentQuestionIndex] && (
                <div className="text-center">
                  <div className="inline-block px-4 py-2 bg-mystical-100 dark:bg-mystical-900/30 rounded-full">
                    <span className="text-sm font-medium text-mystical-700 dark:text-mystical-300">
                      {["Never", "Rarely", "Sometimes", "Often", "Usually", "Always"][responses[currentQuestionIndex] - 1]}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center max-w-3xl mx-auto">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!canAdvance || isSubmitting}
            className="px-6 bg-mystical-600 hover:bg-mystical-700"
          >
            {isSubmitting ? (
              "Calculating Results..."
            ) : isLastQuestion ? (
              "Complete Assessment"
            ) : (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        {/* Dimension Progress Dots */}
        <div className="mt-12 flex justify-center">
          <div className="flex space-x-3">
            {['selfAwareness', 'emotionalRegulation', 'relationshipIntegration', 'innerCriticWork', 'projectionAwareness', 'integrationPractices'].map((dimension, index) => {
              const startIndex = index * 5;
              const endIndex = startIndex + 5;
              const isCurrentDimension = currentQuestionIndex >= startIndex && currentQuestionIndex < endIndex;
              const isCompleted = currentQuestionIndex >= endIndex;
              
              return (
                <div
                  key={dimension}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isCompleted
                      ? 'bg-green-500'
                      : isCurrentDimension
                      ? 'bg-mystical-600'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  title={dimensionInfo[dimension as keyof typeof dimensionInfo]?.title}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}