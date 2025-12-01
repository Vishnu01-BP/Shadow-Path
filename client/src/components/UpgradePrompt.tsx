import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { Check, X, Crown } from "lucide-react";

interface UpgradePromptProps {
  isOpen?: boolean;
  featureBlocked?: "journal" | "assessment";
  currentUsage?: any;
  onClose?: () => void;
  featureName?: string;
  message?: string;
}

export default function UpgradePrompt({ 
  isOpen = true, 
  featureBlocked = "journal", 
  currentUsage, 
  onClose, 
  featureName, 
  message 
}: UpgradePromptProps) {
  if (!isOpen) return null;
  const [, setLocation] = useLocation();

  const handleUpgrade = () => {
    setLocation('/subscribe');
  };

  return (
    <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-amber-600" />
            <CardTitle className="text-lg text-amber-900 dark:text-amber-100">
              Premium Feature Required
            </CardTitle>
          </div>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-amber-800 dark:text-amber-200">
          {message || `You've reached your ${featureBlocked === 'journal' ? 'journal entry' : 'assessment'} limit. Upgrade to continue your shadow work journey.`}
        </p>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Current (Free)</h4>
            <ul className="text-sm space-y-1 text-gray-600 dark:text-gray-400">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>5 journal entries/month</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>1 assessment total</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>AI insights & analysis</span>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-purple-900 dark:text-purple-100">Premium</h4>
            <ul className="text-sm space-y-1 text-purple-700 dark:text-purple-300">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Unlimited journal entries</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Unlimited assessments</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>AI insights & analysis</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-green-500" />
                <span>Priority support</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="flex space-x-2 pt-2">
          <Button onClick={handleUpgrade} className="flex-1">
            Upgrade Now
          </Button>
          {onClose && (
            <Button variant="outline" onClick={onClose}>
              Later
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}