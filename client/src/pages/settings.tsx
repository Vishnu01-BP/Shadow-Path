import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useClerk } from "@clerk/clerk-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { usePageTitle } from "@/hooks/usePageTitle";
import { ShimmerCard, ShimmerText, Shimmer, ShimmerButton } from "@/components/ui/shimmer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/firebase";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SubscriptionManagement from "@/components/SubscriptionManagement";
import { getAvatarColor } from "@/lib/avatar-colors";
import { useTheme } from "@/components/theme-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  User, 
  RefreshCw, 
  LogOut,
  Shield,
  Palette,
  Trash2,
  Download,
  Crown
} from "lucide-react";
import { useLocation } from "wouter";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";
import { useProtectedNavigation } from "@/contexts/NavigationGuardContext";

interface UserSettings {
  id: number;
  userId: string;
  theme: string;
}

interface ShadowAssessment {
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

export default function Settings() {
  usePageTitle("Settings");
  const [, setLocation] = useLocation();
  const protectedNavigate = useProtectedNavigation();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();
  const { signOut } = useClerk();
  const [isRetakeDialogOpen, setIsRetakeDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const { data: featureAccess, isLoading: featureAccessLoading } = useFeatureAccess();

  // Fetch user settings
  const { data: settings, isLoading: settingsLoading } = useQuery<UserSettings>({
    queryKey: ["/api/settings"],
  });

  // Fetch latest shadow assessment
  const { data: shadowAssessment } = useQuery<ShadowAssessment>({
    queryKey: ["/api/shadow-assessment/latest"],
  });

  // Update settings mutation
  const updateSettings = useMutation({
    mutationFn: async (newSettings: Partial<UserSettings>) => {
      const response = await apiRequest("PUT", "/api/settings", newSettings);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings"] });
      toast({
        title: "Settings Updated",
        description: "Your preferences have been saved successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Export data mutation
  const exportMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("GET", "/api/export-data");
      return response.json();
    },
    onSuccess: (data) => {
      // Create and download the file
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `shadowpath-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast({
        title: "Data Exported",
        description: "Your data has been downloaded successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Export Failed",
        description: "There was an error exporting your data. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Delete account mutation
  const deleteMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("DELETE", "/api/delete-account");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Account Deleted",
        description: "Your account and all data have been permanently deleted.",
      });
      // Redirect to home page after deletion
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    },
    onError: (error) => {
      toast({
        title: "Deletion Failed",
        description: "There was an error deleting your account. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme as "light" | "dark" | "system");
    updateSettings.mutate({ theme: newTheme });
  };



  const handleRetakeAssessment = () => {
    setIsRetakeDialogOpen(false);
    protectedNavigate("/shadow-assessment");
  };

  const handleLogout = async () => {
    try {
      toast({
        title: "Logging out...",
        description: "Please wait while we securely log you out.",
      });
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
      toast({
        title: "Error",
        description: "There was an issue signing out. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleExportData = () => {
    exportMutation.mutate();
  };

  const handleDeleteAccount = () => {
    deleteMutation.mutate();
  };

  if (settingsLoading) {
    return (
      <div className="min-h-screen bg-background pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Shimmer className="h-8 w-32 mb-2 rounded" />
            <Shimmer className="h-6 w-96 rounded" />
          </div>
          
          <div className="space-y-6">
            <ShimmerCard />
            <ShimmerCard />
            <ShimmerCard />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Settings</h1>
          <p className="text-muted-foreground text-lg">
            Customize your ShadowPath experience and manage your account.
          </p>
        </div>

        <div className="space-y-8">
          <Tabs defaultValue="general" className="w-full">
            <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-transparent p-0 text-muted-foreground border-b border-border w-full">
              <TabsTrigger 
                value="general" 
                className="inline-flex items-center justify-center whitespace-nowrap rounded-none border-b-2 border-b-transparent bg-transparent px-6 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-b-mystical-500 data-[state=active]:text-foreground data-[state=active]:shadow-none hover:text-foreground"
              >
                General
              </TabsTrigger>
              <TabsTrigger 
                value="subscription" 
                className="inline-flex items-center justify-center whitespace-nowrap rounded-none border-b-2 border-b-transparent bg-transparent px-6 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:border-b-mystical-500 data-[state=active]:text-foreground data-[state=active]:shadow-none hover:text-foreground"
              >
                Subscription
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="general" className="mt-8 space-y-8">
          {/* Profile Section */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-background via-background to-muted/20">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center space-x-3 text-xl">
                <div className="p-2 rounded-lg bg-gradient-to-r from-mystical-500 to-mystical-600">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span>Profile</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 text-center sm:text-left">
                <Avatar className="w-20 h-20 sm:w-16 sm:h-16 flex-shrink-0">
                  <AvatarImage src={user?.profileImageUrl ?? undefined} alt={user?.firstName || "User"} />
                  <AvatarFallback className={`${getAvatarColor(user?.firstName?.[0] || user?.email?.[0] || "U")} text-white text-xl sm:text-lg font-semibold`}>
                    {user?.firstName?.[0] || user?.email?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg leading-tight">
                    {user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : user?.email}
                  </h3>
                  <p className="text-muted-foreground text-sm sm:text-base truncate">{user?.email}</p>
                </div>
              </div>

              {shadowAssessment && (
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                    <div className="flex-1">
                      <h4 className="font-medium mb-2">Shadow Integration Level</h4>
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                        <Badge variant="secondary" className="bg-mystical-100 text-mystical-800 dark:bg-mystical-900/20 dark:text-mystical-400 w-fit">
                          {shadowAssessment.overallScore}% Integration
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {shadowAssessment.overallScore <= 40 ? "Early Stage" : 
                           shadowAssessment.overallScore <= 70 ? "Developing" :
                           shadowAssessment.overallScore <= 90 ? "Integrated" : "Alchemizing"}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => protectedNavigate('/assessment-results')}
                        className="w-full sm:w-auto"
                      >
                        <User className="w-4 h-4 mr-2" />
                        View Results
                      </Button>
                      <AlertDialog open={isRetakeDialogOpen} onOpenChange={setIsRetakeDialogOpen}>
                        {featureAccessLoading ? (
                          <Button variant="outline" size="sm" className="w-full sm:w-auto" disabled>
                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                            Loading...
                          </Button>
                        ) : featureAccess?.canTakeAssessment === true ? (
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm" className="w-full sm:w-auto">
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Retake Assessment
                            </Button>
                          </AlertDialogTrigger>
                        ) : (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full sm:w-auto border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400"
                            onClick={() => protectedNavigate('/subscribe')}
                          >
                            <Crown className="w-4 h-4 mr-2" />
                            Upgrade to Retake
                          </Button>
                        )}
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Retake Shadow Integration Assessment</AlertDialogTitle>
                            <AlertDialogDescription>
                              Retaking the assessment will replace your current shadow integration scores. 
                              This may affect the personalization of your therapeutic prompts. Are you sure you want to continue?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleRetakeAssessment}>
                              Continue with Retake
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Appearance Section */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-background via-background to-muted/20">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center space-x-3 text-xl">
                <div className="p-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500">
                  <Palette className="w-5 h-5 text-white" />
                </div>
                <span>Appearance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-muted">
                <div className="space-y-1">
                  <Label className="text-base font-semibold">Theme</Label>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred color scheme
                  </p>
                </div>
                <Select value={theme} onValueChange={handleThemeChange}>
                  <SelectTrigger className="w-44 h-11 rounded-lg border-2 hover:border-mystical-300 transition-colors">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="light" className="rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Sun className="w-4 h-4 text-yellow-500" />
                        <span>Light</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="dark" className="rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Moon className="w-4 h-4 text-blue-500" />
                        <span>Dark</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="system" className="rounded-lg">
                      <div className="flex items-center space-x-3">
                        <SettingsIcon className="w-4 h-4 text-gray-500" />
                        <span>System</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>



          {/* Privacy & Security Section */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-background via-background to-muted/20">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center space-x-3 text-xl">
                <div className="p-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span>Privacy & Security</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 rounded-lg bg-green-500">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold text-green-800 dark:text-green-200 text-lg">
                    Your Data is Secure
                  </span>
                </div>
                <ul className="text-sm text-green-700 dark:text-green-300 space-y-2">
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span>All journal entries are encrypted end-to-end</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span>Your data is never shared with third parties</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span>We are GDPR compliant</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    <span>You have full control over your data</span>
                  </li>
                </ul>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-muted">
                <div className="space-y-1">
                  <Label className="text-base font-semibold">Data Export</Label>
                  <p className="text-sm text-muted-foreground">
                    Download all your journal entries and assessment data
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={handleExportData}
                  className="rounded-lg border-2 hover:border-mystical-300 transition-colors"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
              </div>

              <Separator className="my-8" />

              <div className="flex items-center justify-between p-4 rounded-xl bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-800">
                <div className="space-y-1">
                  <Label className="text-base font-semibold text-red-600">Delete Account</Label>
                  <p className="text-sm text-muted-foreground">
                    Permanently delete your account and all associated data
                  </p>
                </div>
                <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                  <AlertDialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 border-red-200 hover:border-red-300 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Account
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-red-600">Delete Account</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your account and remove all your data from our servers, including:
                        <ul className="mt-2 space-y-1 list-disc list-inside">
                          <li>All journal entries and reflections</li>
                          <li>Personality and shadow integration assessments</li>
                          <li>Account settings and preferences</li>
                          <li>AI-generated insights and analysis</li>
                        </ul>
                        <p className="mt-3 font-medium">Are you absolutely sure you want to delete your account?</p>
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={handleDeleteAccount}
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        Yes, Delete Account
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>



          {/* Account Actions */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-background via-background to-muted/20">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center space-x-3 text-xl">
                <div className="p-2 rounded-lg bg-gradient-to-r from-gray-500 to-gray-600">
                  <LogOut className="w-5 h-5 text-white" />
                </div>
                <span>Account Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-muted">
                <div className="space-y-1">
                  <Label className="text-base font-semibold">Sign Out</Label>
                  <p className="text-sm text-muted-foreground">
                    Sign out of your ShadowPath account
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={handleLogout}
                  className="text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-950/20 border-2 hover:border-gray-300 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>
            </TabsContent>
            
            <TabsContent value="subscription" className="mt-8">
              <div className="rounded-xl overflow-hidden">
                <SubscriptionManagement />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
