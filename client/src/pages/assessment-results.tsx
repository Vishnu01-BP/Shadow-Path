import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import { useProtectedNavigation } from "@/contexts/NavigationGuardContext";
import { usePageTitle } from "@/hooks/usePageTitle";
import { 
  ArrowLeft, 
  Brain, 
  Heart, 
  Users, 
  Scale, 
  Eye, 
  BookOpen,
  TrendingUp,
  Activity,
  Target,
  Lightbulb,
  PenTool,
  RefreshCw,
  Crown
} from "lucide-react";
import { format } from "date-fns";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";

// AI insights component removed for improved performance

// Shadow dimension icons and info
const dimensionInfo = {
  selfAwareness: { 
    title: "Self-Awareness", 
    icon: Brain, 
    description: "Recognizing unconscious patterns and triggers",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
  },
  emotionalRegulation: { 
    title: "Emotional Regulation", 
    icon: Heart, 
    description: "Processing difficult emotions without reactivity",
    color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
  },
  relationshipIntegration: { 
    title: "Relationship Integration", 
    icon: Users, 
    description: "Maintaining authenticity in connections",
    color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
  },
  innerCriticWork: { 
    title: "Inner Critic Work", 
    icon: Scale, 
    description: "Transforming self-judgment into compassion",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400"
  },
  projectionAwareness: { 
    title: "Projection Awareness", 
    icon: Eye, 
    description: "Owning disowned parts reflected in others",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
  },
  integrationPractices: { 
    title: "Integration Practices", 
    icon: BookOpen, 
    description: "Consistent shadow work and self-reflection",
    color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/20 dark:text-indigo-400"
  }
};

function getScoreInterpretation(score: number) {
  if (score <= 40) return { 
    stage: "Early Stage", 
    color: "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400",
    description: "Beginning your shadow work journey with foundational awareness"
  };
  if (score <= 70) return { 
    stage: "Developing", 
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400",
    description: "Actively building shadow integration skills"
  };
  if (score <= 90) return { 
    stage: "Integrated", 
    color: "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
    description: "Strong foundation in shadow work practices"
  };
  return { 
    stage: "Alchemizing", 
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
    description: "Advanced integration, helping others transform"
  };
}

function getIntegrationGuidance(score: number): string {
  if (score <= 40) {
    return "You're at the beginning of your shadow work journey. Focus on developing awareness of your triggers and patterns. Start with gentle observation without judgment.";
  } else if (score <= 70) {
    return "You're actively developing shadow integration skills. Continue building your emotional regulation practices and deepen your self-awareness work.";
  } else if (score <= 90) {
    return "You have a strong foundation in shadow work. Focus on integration practices and supporting others on their journey while maintaining your own growth.";
  } else {
    return "You've reached an advanced level of shadow integration. Consider how you can share your wisdom and guide others while continuing to explore the deeper mysteries of your psyche.";
  }
}

interface ShadowAssessmentResult {
  id: number;
  userId: string;
  overallScore: number;
  selfAwarenessScore: number;
  emotionalRegulationScore: number;
  relationshipIntegrationScore: number;
  innerCriticWorkScore: number;
  projectionAwarenessScore: number;
  integrationPracticesScore: number;
  createdAt: string;
}

export default function AssessmentResults() {
  usePageTitle("Assessment Results");
  const [, setLocation] = useLocation();
  const protectedNavigate = useProtectedNavigation();
  const { data: featureAccess, isLoading: featureAccessLoading } = useFeatureAccess();

  const { data: shadowAssessment, isLoading } = useQuery<ShadowAssessmentResult>({
    queryKey: ['/api/shadow-assessment/latest'],
  });



  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Skeleton className="h-8 w-64 mb-4" />
            <Skeleton className="h-4 w-96" />
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6">
                  <Skeleton className="h-12 w-12 mx-auto mb-4" />
                  <Skeleton className="h-6 w-24 mx-auto mb-2" />
                  <Skeleton className="h-8 w-32 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!shadowAssessment) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Activity className="w-16 h-16 text-mystical-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">No Assessment Found</h1>
            <p className="text-muted-foreground mb-6">
              You haven't completed the Shadow Integration Assessment yet.
            </p>
            <Button 
              onClick={() => protectedNavigate('/shadow-assessment')} 
              className="bg-mystical-600 hover:bg-mystical-700"
            >
              Take Assessment
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const interpretation = getScoreInterpretation(shadowAssessment.overallScore);

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            onClick={() => protectedNavigate('/dashboard')} 
            variant="ghost" 
            className="mb-4"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Shadow Integration Assessment Results
          </h1>
          <p className="text-muted-foreground">
            Completed on {format(new Date(shadowAssessment.createdAt), 'MMMM dd, yyyy')}
          </p>
        </div>

        {/* Overall Integration Level */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-mystical-600" />
              <span>Overall Integration Level</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-8 mb-6">
              <div className="text-6xl font-bold gradient-text">
                {shadowAssessment.overallScore}%
              </div>
              <div className="flex-1 w-full">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-muted-foreground">Integration Level</span>
                  <Badge className={interpretation.color}>
                    {interpretation.stage}
                  </Badge>
                </div>
                <Progress value={shadowAssessment.overallScore} className="h-3 mb-3" />
                <p className="text-muted-foreground">
                  {interpretation.description}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Your Integration Guidance */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-mystical-600" />
              <span>Your Integration Guidance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              {getIntegrationGuidance(shadowAssessment.overallScore)}
            </p>
          </CardContent>
        </Card>

        {/* Dimension Breakdown */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Dimension Breakdown</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(dimensionInfo).map(([key, info]) => {
              const score = (shadowAssessment as any)[`${key}Score`] as number;
              const IconComponent = info.icon;
              const dimensionInterpretation = getScoreInterpretation(score);
              
              return (
                <Card key={key} className="relative overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-mystical-100 dark:bg-mystical-900/20 flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-mystical-600 dark:text-mystical-400" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{info.title}</CardTitle>
                        <Badge className={dimensionInterpretation.color}>
                          {dimensionInterpretation.stage}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-2xl font-bold gradient-text">{score}%</span>
                      </div>
                      <Progress value={score} className="h-2 mb-3" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {info.description}
                    </p>
                    <div className="bg-muted/30 rounded-lg p-3">
                      <h4 className="font-medium text-sm mb-2">Recommended Focus:</h4>
                      <p className="text-xs text-muted-foreground">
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
        </div>

        {/* AI insights removed for improved performance */}

        {/* Continue Your Journey */}
        <Card className="bg-gradient-to-r from-mystical-50 to-mystical-100 dark:from-mystical-950/20 dark:to-mystical-900/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-mystical-600" />
              <span>Continue Your Journey</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6">
              Now that you understand your shadow integration level, it's time to put this awareness into practice. 
              Start journaling, reflecting, and processing your emotions with our guided shadow work tools.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button 
                onClick={() => {
                  // Clear all session data to ensure fresh new entry
                  sessionStorage.removeItem('editingEntry');
                  sessionStorage.removeItem('journalSession');
                  sessionStorage.removeItem('preservedJournalState');
                  sessionStorage.removeItem('draftContent');
                  protectedNavigate('/journal');
                }}
                className="bg-mystical-600 hover:bg-mystical-700 h-12"
              >
                <PenTool className="mr-2 w-4 h-4" />
                Start Shadow Work Journaling
              </Button>
              <Button 
                onClick={() => protectedNavigate('/academy')}
                variant="outline"
                className="h-12"
              >
                <BookOpen className="mr-2 w-4 h-4" />
                Explore Shadow Work Academy
              </Button>
              {featureAccessLoading ? (
                <Button 
                  variant="outline"
                  className="h-12"
                  disabled
                >
                  <RefreshCw className="mr-2 w-4 h-4 animate-spin" />
                  Loading...
                </Button>
              ) : featureAccess?.canTakeAssessment === true ? (
                <Button 
                  onClick={() => protectedNavigate('/shadow-assessment')}
                  variant="outline"
                  className="h-12"
                >
                  <RefreshCw className="mr-2 w-4 h-4" />
                  Retake Assessment
                </Button>
              ) : (
                <Button 
                  onClick={() => protectedNavigate('/subscribe')}
                  variant="outline"
                  className="h-12 border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400"
                >
                  <Crown className="mr-2 w-4 h-4" />
                  Upgrade to Retake
                </Button>
              )}
              <Button 
                onClick={() => protectedNavigate('/dashboard')}
                variant="outline"
                className="h-12"
              >
                <Activity className="mr-2 w-4 h-4" />
                View Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}