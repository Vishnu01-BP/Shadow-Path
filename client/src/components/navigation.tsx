import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/hooks/useAuth";
import { useClerk } from "@clerk/clerk-react";
import { useProtectedNavigation, useNavigationGuard } from "@/contexts/NavigationGuardContext";
import { 
  Moon, 
  Sun, 
  Menu, 
  Home, 
  BookOpen, 
  PenTool, 
  Settings, 
  LogOut,
  User,
  GraduationCap,
  Zap,
  Loader2,
  BarChart3,
  Brain,
  Crown,
  Lock,
  AlertTriangle
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAvatarColor } from "@/lib/avatar-colors";

export function Navigation() {
  const [location, setLocation] = useLocation();
  const { theme, setTheme } = useTheme();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const { signOut } = useClerk();
  const { data: featureAccess } = useFeatureAccess();
  
  // Protected navigation hooks
  const protectedNavigate = useProtectedNavigation();
  const { showConfirmDialog, pendingPath, confirmNavigation, cancelNavigation } = useNavigationGuard();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleJournalClick = () => {
    console.log('🔘 Journal button clicked');
    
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
    
    // For Journal navigation, we want to use protected navigation but ensure it goes to journal page
    console.log('🔐 Using protected navigation to /journal with custom handler');
    protectedNavigate('/journal');
  };

  const handleNavClick = () => {
    // Close mobile menu when any nav item is clicked
    setIsMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    toast({
      title: "Logging out...",
      description: "Please wait while we securely log you out.",
    });
    
    try {
      console.log('Attempting to sign out...');
      await signOut({ redirectUrl: "/" });
      console.log('Sign out successful');
    } catch (error) {
      console.error('Error signing out:', error);
      toast({
        title: "Error",
        description: "There was an issue signing out. Please try again.",
        variant: "destructive",
      });
      setIsLoggingOut(false);
    }
  };

  const navItems = [
    { href: "/journal", label: "Journal", icon: PenTool },
    { href: "/entries", label: "Past Entries", icon: BookOpen },
    { href: "/academy", label: "Academy", icon: GraduationCap },
    { href: "/subscribe", label: "Upgrade", icon: Crown },
  ];

  if (!isAuthenticated) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-mystical-500 to-amber-500 rounded-lg flex items-center justify-center">
                <Moon className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl gradient-text">ShadowPath</span>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Desktop buttons */}
              <div className="hidden sm:flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location.href = '/sign-in'}
                  className="text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400"
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    const section = document.getElementById("pricing-section"); 
                    section?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-700 hover:to-rose-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
                >
                  Get Started
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="rounded-lg"
                >
                  {theme === "light" ? (
                    <Moon className="w-4 h-4" />
                  ) : (
                    <Sun className="w-4 h-4" />
                  )}
                </Button>
              </div>
              
              {/* Mobile menu */}
              <div className="flex sm:hidden items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="rounded-lg h-10 w-10 p-0"
                >
                  {theme === "light" ? (
                    <Moon className="w-4 h-4" />
                  ) : (
                    <Sun className="w-4 h-4" />
                  )}
                </Button>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-10 w-10 p-0">
                      <Menu className="w-5 h-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-80">
                    <div className="flex flex-col space-y-6 mt-8">
                      <div className="text-center pb-6 border-b">
                        <div className="w-12 h-12 bg-gradient-to-br from-mystical-500 to-amber-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                          <Moon className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="font-bold text-xl gradient-text">ShadowPath</h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                          Transform through shadow work
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <Button
                          onClick={() => {
                            const section = document.getElementById("pricing-section"); 
                            section?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="w-full bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-700 hover:to-rose-700 text-white py-3 rounded-lg font-medium text-base h-12"
                        >
                          Get Started
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => window.location.href = '/sign-in'}
                          className="w-full border-2 border-purple-300 dark:border-purple-600 hover:border-purple-400 dark:hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/50 py-3 text-base h-12"
                        >
                          Sign In
                        </Button>
                      </div>
                      
                      <div className="pt-6 border-t text-center">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Begin your journey to psychological wholeness
                        </p>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button 
            onClick={() => protectedNavigate("/")} 
            className="flex items-center space-x-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-mystical-500 to-amber-500 rounded-lg flex items-center justify-center">
              <Moon className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl gradient-text">ShadowPath</span>
          </button>
          
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              if (item.href === "/journal") {
                return (
                  <Button
                    key={item.href}
                    onClick={handleJournalClick}
                    variant={location === item.href ? "default" : "ghost"}
                    size="sm"
                    className={`flex items-center space-x-2 ${
                      !featureAccess?.canCreateJournalEntry 
                        ? 'text-gray-400 cursor-not-allowed dark:text-gray-500' 
                        : ''
                    }`}
                    disabled={!featureAccess?.canCreateJournalEntry}
                  >
                    {featureAccess?.canCreateJournalEntry ? (
                      <PenTool className="w-4 h-4" />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                    <span>{item.label}</span>
                  </Button>
                );
              }
              return (
                <Button
                  key={item.href}
                  onClick={() => protectedNavigate(item.href)}
                  variant={location === item.href ? "default" : "ghost"}
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Button>
              );
            })}

            {/* Theme Toggle Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="rounded-lg h-9 w-9 p-0"
              title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.profileImageUrl ?? undefined} alt={user?.firstName || "User"} />
                    <AvatarFallback className={`${getAvatarColor(user?.firstName?.[0] || user?.email?.[0] || "U")} text-white`}>
                      {user?.firstName?.[0] || user?.email?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex items-center justify-start gap-2 p-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.profileImageUrl ?? undefined} alt={user?.firstName || "User"} />
                    <AvatarFallback className={`${getAvatarColor(user?.firstName?.[0] || user?.email?.[0] || "U")} text-white`}>
                      {user?.firstName?.[0] || user?.email?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col space-y-1 leading-none">
                    <p className="font-medium">
                      {user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : user?.email}
                    </p>
                    {user?.email && (
                      <p className="w-[200px] truncate text-sm text-muted-foreground">
                        {user.email}
                      </p>
                    )}
                  </div>
                </div>
                
                <DropdownMenuItem onClick={() => protectedNavigate("/settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleLogout}
                  className="text-red-600 dark:text-red-400"
                  disabled={isLoggingOut}
                >
                  {isLoggingOut ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <LogOut className="mr-2 h-4 w-4" />
                  )}
                  <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  {/* User Profile */}
                  <div className="flex items-center space-x-3 p-3 border-b mb-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user?.profileImageUrl ?? undefined} alt={user?.firstName || "User"} />
                      <AvatarFallback className={`${getAvatarColor(user?.firstName?.[0] || user?.email?.[0] || "U")} text-white`}>
                        {user?.firstName?.[0] || user?.email?.[0] || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <p className="font-medium">
                        {user?.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : user?.email}
                      </p>
                      {user?.email && (
                        <p className="text-sm text-muted-foreground truncate">
                          {user.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Dashboard - Mobile only */}
                  <Button
                    onClick={() => {
                      protectedNavigate("/dashboard");
                      setIsMobileMenuOpen(false);
                    }}
                    variant={location === "/dashboard" || location === "/" ? "default" : "ghost"}
                    className="w-full justify-start"
                  >
                    <BarChart3 className="mr-2 w-4 h-4" />
                    Dashboard
                  </Button>

                  {navItems.map((item) => {
                    if (item.href === "/journal") {
                      return (
                        <Button
                          key={item.href}
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            handleJournalClick();
                          }}
                          variant={location === item.href ? "default" : "ghost"}
                          className={`w-full justify-start ${
                            !featureAccess?.canCreateJournalEntry 
                              ? 'text-gray-400 cursor-not-allowed dark:text-gray-500' 
                              : ''
                          }`}
                          disabled={!featureAccess?.canCreateJournalEntry}
                        >
                          {featureAccess?.canCreateJournalEntry ? (
                            <PenTool className="mr-2 w-4 h-4" />
                          ) : (
                            <Lock className="mr-2 w-4 h-4" />
                          )}
                          {item.label}
                        </Button>
                      );
                    }
                    return (
                      <Button
                        key={item.href}
                        onClick={() => {
                          protectedNavigate(item.href);
                          setIsMobileMenuOpen(false);
                        }}
                        variant={location === item.href ? "default" : "ghost"}
                        className="w-full justify-start"
                      >
                        <item.icon className="mr-2 w-4 h-4" />
                        {item.label}
                      </Button>
                    );
                  })}
                  
                  <Button
                    variant="ghost"
                    onClick={toggleTheme}
                    className="w-full justify-start"
                  >
                    {theme === "light" ? (
                      <Moon className="mr-2 w-4 h-4" />
                    ) : (
                      <Sun className="mr-2 w-4 h-4" />
                    )}
                    {theme === "light" ? "Dark Mode" : "Light Mode"}
                  </Button>

                  <Button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      protectedNavigate("/settings");
                    }}
                    variant="ghost"
                    className="w-full justify-start"
                  >
                    <Settings className="mr-2 w-4 h-4" />
                    Settings
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full justify-start text-red-600 dark:text-red-400"
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut ? (
                      <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    ) : (
                      <LogOut className="mr-2 w-4 h-4" />
                    )}
                    {isLoggingOut ? "Logging out..." : "Log out"}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Global unsaved changes confirmation dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={(open) => !open && cancelNavigation()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Unsaved Changes
            </DialogTitle>
            <DialogDescription>
              {pendingPath === '/journal' 
                ? "You have unsaved changes in your reflection. Do you want to continue writing or start a new journal entry?"
                : "You have unsaved changes. Do you want to continue writing or discard your reflection?"
              }
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:gap-3">
            <Button
              variant="outline"
              onClick={cancelNavigation}
              className="w-full sm:w-auto"
            >
              Continue Writing
            </Button>
            <Button
              onClick={confirmNavigation}
              className="w-full sm:w-auto bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
            >
              {pendingPath === '/journal' ? "Start New Entry" : "Discard and Leave"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </nav>
  );
}

export default Navigation;
