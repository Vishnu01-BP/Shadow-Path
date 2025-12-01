import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { usePageTitle } from "@/hooks/usePageTitle";
import { trackJournal, trackAuth } from "@/lib/firebase";
import { useFeatureAccess, useUsageStats } from "@/hooks/useFeatureAccess";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Lock, Crown } from "lucide-react";

// Emotion color mapping
const emotionColors: Record<string, string> = {
  joy: "bg-yellow-100 border-yellow-300 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-400",
  sadness: "bg-blue-100 border-blue-300 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400",
  anger: "bg-red-100 border-red-300 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400",
  fear: "bg-purple-100 border-purple-300 text-purple-800 dark:bg-purple-900/20 dark:border-purple-800 dark:text-purple-400",
  shame: "bg-orange-100 border-orange-300 text-orange-800 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-400",
  guilt: "bg-pink-100 border-pink-300 text-pink-800 dark:bg-pink-900/20 dark:border-pink-800 dark:text-pink-400",
  disgust: "bg-green-100 border-green-300 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400",
  surprise: "bg-amber-100 border-amber-300 text-amber-800 dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-400",
  love: "bg-rose-100 border-rose-300 text-rose-800 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-400",
  envy: "bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-400",
  pride: "bg-violet-100 border-violet-300 text-violet-800 dark:bg-violet-900/20 dark:border-violet-800 dark:text-violet-400",
  grief: "bg-slate-100 border-slate-300 text-slate-800 dark:bg-slate-900/20 dark:border-slate-800 dark:text-slate-400",
  loneliness: "bg-indigo-100 border-indigo-300 text-indigo-800 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-400",
  hope: "bg-cyan-100 border-cyan-300 text-cyan-800 dark:bg-cyan-900/20 dark:border-cyan-800 dark:text-cyan-400",
  frustration: "bg-gray-100 border-gray-300 text-gray-800 dark:bg-gray-900/20 dark:border-gray-800 dark:text-gray-400",
};
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ShimmerStats, ShimmerCard, ShimmerJournalEntry, ShimmerAssessment, ShimmerText, Shimmer } from "@/components/ui/shimmer";
import { Link } from "wouter";
import { 
  Brain, 
  Heart, 
  Users, 
  Scale, 
  Eye, 
  BookOpen,
  TrendingUp,
  Calendar,
  ArrowRight,
  BarChart3,
  Activity,
  Target,
  Lightbulb,
  PenTool,
  Flame,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { format } from "date-fns";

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

interface DashboardData {
  shadowAssessment: {
    overallScore: number;
    selfAwarenessScore: number;
    emotionalRegulationScore: number;
    relationshipIntegrationScore: number;
    innerCriticWorkScore: number;
    projectionAwarenessScore: number;
    integrationPracticesScore: number;
  } | null;
  recentEntries: Array<{
    id: number;
    emotion: string;
    content: string;
    createdAt: string;
    intensity?: number;
  }>;
  stats: {
    totalEntries: number;
    currentStreak: number;
    monthlyEntries: number;
    newInsights: number;
  };
  emotionTrends: Array<{
    emotion: string;
    count: number;
    avgIntensity: number;
  }>;
}

export default function Dashboard() {
  usePageTitle("Shadow Work Dashboard");
  const [, setLocation] = useLocation();
  const [isAssessmentCardOpen, setIsAssessmentCardOpen] = useState(false);
  const { toast } = useToast();
  const { data: featureAccess } = useFeatureAccess();
  const { data: usageStats } = useUsageStats();
  

  
  // Handle payment redirect from Stripe
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const subscription = urlParams.get('subscription');
    const redirectStatus = urlParams.get('redirect_status');
    const error = urlParams.get('error');

    if (subscription === 'success' && redirectStatus === 'succeeded') {
      window.history.replaceState({}, document.title, '/payment/success');
      setLocation('/payment/success');
      return;
    }
    
    if (error || redirectStatus === 'failed') {
      window.history.replaceState({}, document.title, '/payment/error');
      setLocation('/payment/error');
      return;
    }
  }, [setLocation]);

  const { data: dashboardData, isLoading } = useQuery<DashboardData>({
    queryKey: ["/api/dashboard"],
    staleTime: 0, // Always consider data stale to ensure fresh updates
    refetchOnWindowFocus: true, // Refetch when user returns to dashboard
    refetchOnMount: true, // Always refetch when component mounts
  });

  const { data: dailyReflection } = useQuery<{ reflection: string }>({
    queryKey: ["/api/daily-reflection"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Skeleton */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <Shimmer className="h-9 w-64 rounded" />
              <div className="text-right space-y-1">
                <Shimmer className="h-4 w-12 rounded ml-auto" />
                <Shimmer className="h-6 w-32 rounded" />
              </div>
            </div>
            <Shimmer className="h-6 w-96 rounded" />
          </div>

          {/* Stats Grid Skeleton */}
          <ShimmerStats />

          <div className="grid gap-6 lg:grid-cols-3 mt-8">
            {/* Left Column Skeleton */}
            <div className="lg:col-span-2 space-y-6">
              <ShimmerAssessment />
              <ShimmerCard />
            </div>

            {/* Right Column Skeleton */}
            <div className="space-y-6">
              <ShimmerCard />
              <ShimmerCard />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const shadowAssessment = dashboardData?.shadowAssessment;
  const recentEntries = dashboardData?.recentEntries || [];
  const stats = dashboardData?.stats || { totalEntries: 0, currentStreak: 0, monthlyEntries: 0, newInsights: 0 };
  const emotionTrends = dashboardData?.emotionTrends || [];

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold gradient-text">Shadow Work Dashboard</h1>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Today</p>
              <p className="text-lg font-semibold">{format(new Date(), 'MMMM dd, yyyy')}</p>
            </div>
          </div>
          <p className="text-muted-foreground text-lg">
            Your journey into the depths of self-discovery and integration
          </p>
        </div>







        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Shadow Integration Overview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shadow Integration Overview - Collapsible */}
            {shadowAssessment ? (
              <Card>
                <Collapsible open={isAssessmentCardOpen} onOpenChange={setIsAssessmentCardOpen}>
                  <CollapsibleTrigger asChild>
                    <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Activity className="w-5 h-5 text-mystical-600 dark:text-mystical-400" />
                          <div>
                            <CardTitle className="text-card-foreground">Shadow Integration Level</CardTitle>
                            {!isAssessmentCardOpen && (
                              <div className="flex items-center space-x-2 mt-1">
                                <div className="text-2xl font-bold gradient-text">
                                  {shadowAssessment.overallScore}%
                                </div>
                                <Badge className={getScoreInterpretation(shadowAssessment.overallScore).color}>
                                  {getScoreInterpretation(shadowAssessment.overallScore).stage}
                                </Badge>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          {isAssessmentCardOpen && (
                            <Badge className={getScoreInterpretation(shadowAssessment.overallScore).color}>
                              {getScoreInterpretation(shadowAssessment.overallScore).stage}
                            </Badge>
                          )}
                          {isAssessmentCardOpen ? (
                            <ChevronUp className="w-5 h-5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <CardContent>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="text-4xl font-bold gradient-text">
                      {shadowAssessment.overallScore}%
                    </div>
                    <div className="flex-1">
                      <Progress value={shadowAssessment.overallScore} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-2">
                        {getScoreInterpretation(shadowAssessment.overallScore).description}
                      </p>
                    </div>
                  </div>

                  {/* Dimension Breakdown */}
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(dimensionInfo).map(([key, info]) => {
                      const score = (shadowAssessment as any)[`${key}Score`] as number;
                      const IconComponent = info.icon;
                      
                      return (
                        <div key={key} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                          <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center">
                            <IconComponent className="w-4 h-4 text-mystical-600 dark:text-mystical-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate text-card-foreground">{info.title}</p>
                            <div className="flex items-center space-x-2">
                              <Progress value={score} className="h-1 flex-1" />
                              <span className="text-xs font-medium text-muted-foreground">
                                {score}%
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                    <div className="flex space-x-3 mt-6">
                      <Button onClick={() => setLocation('/assessment-results')} variant="outline">
                        View Full Results
                      </Button>
                      {featureAccess.canTakeAssessment ? (
                        <Button onClick={() => setLocation('/shadow-assessment')} variant="outline">
                          Retake Assessment
                        </Button>
                      ) : (
                        <Button onClick={() => setLocation('/subscribe')} variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400">
                          <Crown className="mr-2 w-4 h-4" />
                          Upgrade to Retake
                        </Button>
                      )}
                    </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ) : (
              <Card>
                <CardContent className="pt-6 text-center">
                  <Activity className="w-12 h-12 text-mystical-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Complete Your Shadow Integration Assessment</h3>
                  <p className="text-muted-foreground mb-6">
                    Discover your current level of shadow work integration across 6 key dimensions
                  </p>
                  <Button onClick={() => setLocation('/shadow-assessment')} className="bg-mystical-600 hover:bg-mystical-700">
                    Take Assessment
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Journal Writing Prompt */}
            <Card className="bg-gradient-to-br from-mystical-50 to-purple-50 dark:from-mystical-900/20 dark:to-purple-900/20 border-mystical-200 dark:border-mystical-800">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PenTool className="w-5 h-5 text-mystical-600 dark:text-mystical-300" />
                  <span className="text-card-foreground">Begin Your Shadow Work</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Transform difficult emotions into insights through guided journaling
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-2 text-card-foreground">Ready to dive deeper?</h4>
                    <p className="text-muted-foreground text-sm mb-4">
                      Start with an emotion you're feeling right now and let AI guide you through meaningful self-exploration.
                    </p>
                  </div>
                  <div className="ml-4">
                    <Button 
                      onClick={() => {
                        if (!featureAccess?.canCreateJournalEntry) {
                          toast({
                            title: "Monthly Limit Reached",
                            description: "You've hit your monthly journal limit. Upgrade to continue writing without limits.",
                            variant: "destructive",
                            action: (
                              <Button onClick={() => setLocation('/subscribe')} variant="outline" size="sm">
                                Upgrade Now
                              </Button>
                            ),
                          });
                          return;
                        }
                        // Clear all session storage to ensure fresh new entry
                        sessionStorage.removeItem('editingEntry');
                        sessionStorage.removeItem('journalSession');
                        sessionStorage.removeItem('preservedJournalState');
                        sessionStorage.removeItem('draftContent');
                        setLocation('/journal');
                      }} 
                      disabled={!featureAccess?.canCreateJournalEntry}
                      className={`px-6 py-3 ${
                        featureAccess?.canCreateJournalEntry 
                          ? 'bg-mystical-600 hover:bg-mystical-700 text-white' 
                          : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                      }`}
                      size="lg"
                    >
                      {featureAccess?.canCreateJournalEntry ? (
                        <>
                          Start Writing
                          <PenTool className="ml-2 w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <Lock className="mr-2 w-4 h-4" />
                          Limit Reached
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>



            {/* Recent Journal Entries */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <PenTool className="w-5 h-5 text-mystical-600 dark:text-mystical-300" />
                    <span className="text-card-foreground">Recent Shadow Work</span>
                  </CardTitle>
                  <Link href="/entries">
                    <Button variant="ghost" size="sm">
                      View All
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                {recentEntries.length > 0 ? (
                  <div className="space-y-4">
                    {recentEntries.slice(0, 5).map((entry) => (
                      <button
                        key={entry.id}
                        onClick={() => setLocation(`/view-entry?id=${entry.id}`)}
                        className="w-full text-left border-l-4 border-mystical-200 pl-4 py-2 hover:bg-mystical-50 hover:border-mystical-400 dark:hover:bg-mystical-950/20 dark:hover:border-mystical-600 transition-all duration-200 rounded-r-lg cursor-pointer group"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <Badge 
                            variant="outline" 
                            className={`text-xs group-hover:scale-105 transition-transform ${emotionColors[entry.emotion.toLowerCase()] || 'bg-gray-100 border-gray-300 text-gray-800 dark:bg-gray-900/20 dark:border-gray-800 dark:text-gray-400'}`}
                          >
                            {entry.emotion}
                          </Badge>
                          <span className="text-xs text-muted-foreground group-hover:text-mystical-600 transition-colors">
                            {format(new Date(entry.createdAt), 'MMM dd')}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2 group-hover:text-foreground transition-colors">
                          {entry.content}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <PenTool className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">No journal entries yet</p>
                    <Button onClick={() => {
                      if (!featureAccess?.canCreateJournalEntry) {
                        toast({
                          title: "Monthly Limit Reached",
                          description: "You've hit your monthly journal limit. Upgrade to continue writing without limits.",
                          variant: "destructive",
                          action: (
                            <Button onClick={() => setLocation('/subscribe')} variant="outline" size="sm">
                              Upgrade Now
                            </Button>
                          ),
                        });
                        return;
                      }
                      // Clear all session storage to ensure fresh new entry
                      sessionStorage.removeItem('editingEntry');
                      sessionStorage.removeItem('journalSession');
                      sessionStorage.removeItem('preservedJournalState');
                      sessionStorage.removeItem('draftContent');
                      setLocation('/journal');
                    }} 
                    disabled={!featureAccess?.canCreateJournalEntry}
                    variant="outline">
                      {featureAccess?.canCreateJournalEntry ? 'Start Writing' : 'Limit Reached'}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Stats and Daily Reflection */}
          <div className="space-y-6">
            {/* Stats Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-mystical-600" />
                  <span>Your Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="w-4 h-4 text-mystical-600" />
                      <span className="text-sm text-muted-foreground">Total Entries</span>
                    </div>
                    <span className="font-semibold">{stats.totalEntries}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Flame className="w-4 h-4 text-mystical-600" />
                      <span className="text-sm text-muted-foreground">Current Streak</span>
                    </div>
                    <span className="font-semibold">{stats.currentStreak} days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-mystical-600" />
                      <span className="text-sm text-muted-foreground">This Month</span>
                    </div>
                    <span className="font-semibold">{stats.monthlyEntries}</span>
                  </div>

                </div>
              </CardContent>
            </Card>

            {/* Usage Quota Banner - Show for all free users */}
            {featureAccess && usageStats && featureAccess.planName === 'Explorer (Free)' && (
              <>
                {/* Usage Status Banner */}
                <Card className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border-amber-200 dark:border-amber-700">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Crown className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                        <div>
                          <p className="font-semibold text-amber-800 dark:text-amber-200">Free Plan Limits</p>
                          <p className="text-sm text-amber-700 dark:text-amber-300">Upgrade to unlock unlimited access</p>
                        </div>
                      </div>
                      <Button onClick={() => setLocation('/subscribe')} size="sm" className="bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-700 hover:to-rose-700">
                        Upgrade
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Usage Quota Card - Combined */}
                <Card className="bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-950/50 dark:to-gray-950/50 border-slate-200 dark:border-slate-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold text-slate-700 dark:text-slate-300">Usage Limits</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Journal Entries */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Journal Entries</span>
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {usageStats.journalEntriesUsed}/5
                        </span>
                      </div>
                      <Progress 
                        value={(parseInt(usageStats.journalEntriesUsed) / 5) * 100} 
                        className="h-2"
                      />
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {5 - parseInt(usageStats.journalEntriesUsed)} entries remaining this month
                      </p>
                    </div>

                    {/* Assessment Status */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Brain className="w-4 h-4 text-green-600 dark:text-green-400" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Assessment</span>
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {usageStats.assessmentsUsed}/1
                        </span>
                      </div>
                      <Progress 
                        value={parseInt(usageStats.assessmentsUsed) >= 1 ? 100 : 0} 
                        className="h-2"
                      />
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {parseInt(usageStats.assessmentsUsed) >= 1 ? 
                          'Free assessment completed' : 
                          'Free assessment available'
                        }
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {/* Daily Shadow Work Reflection */}
            {dailyReflection?.reflection && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Lightbulb className="w-5 h-5 text-mystical-600" />
                    <span>Daily Reflection</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <blockquote className="text-muted-foreground leading-relaxed border-l-4 border-mystical-200 pl-4 italic">
                    {dailyReflection.reflection}
                  </blockquote>
                </CardContent>
              </Card>
            )}

            {/* Emotion Trends */}
            {emotionTrends.length > 0 && (
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-mystical-600" />
                    <span>Emotional Patterns</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Most frequent emotions this month
                  </p>
                </CardHeader>
                <CardContent>
                  {/* Table Headers */}
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-muted text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    <div className="w-20">Emotion</div>
                    <div className="flex-1 text-center">Avg Intensity</div>
                    <div className="w-16 text-right">Frequency</div>
                  </div>
                  
                  <div className="grid gap-2">
                    {emotionTrends.slice(0, 5).map((trend, index) => {
                      const intensityPercentage = (trend.avgIntensity / 10) * 100;
                      const emotionColor = emotionColors[trend.emotion.toLowerCase()] || "bg-gray-100 border-gray-300 text-gray-800 dark:bg-gray-900/20 dark:border-gray-800 dark:text-gray-400";
                      
                      return (
                        <div key={trend.emotion} className="flex items-center justify-between py-2">
                          <div className="w-20">
                            <Badge 
                              variant="outline" 
                              className={`text-xs font-medium ${emotionColor}`}
                            >
                              {trend.emotion}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-center space-x-2 flex-1">
                            <div className="w-20">
                              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-mystical-500 rounded-full transition-all duration-300"
                                  style={{ width: `${intensityPercentage}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-xs font-medium text-mystical-600 min-w-[24px]">
                              {trend.avgIntensity.toFixed(1)}
                            </span>
                          </div>
                          <div className="w-16 text-right">
                            <span className="text-xs text-muted-foreground">
                              {trend.count}×
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}


          </div>
        </div>
      </div>
    </div>
  );
}