import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useSubscriptionUsage, useFeatureLimits } from "@/hooks/useSubscription";

interface UsageIndicatorProps {
  type: 'journal' | 'assessment';
  className?: string;
}

export default function UsageIndicator({ type, className = "" }: UsageIndicatorProps) {
  const { data: subscriptionData } = useSubscriptionUsage();
  const featureLimits = useFeatureLimits(subscriptionData?.subscriptionPlan || 'free', subscriptionData?.usage);

  if (!subscriptionData) return null;

  const isUnlimited = subscriptionData.subscriptionPlan !== 'free';
  const limits = featureLimits.limits;
  
  const usage = type === 'journal' ? limits.journalEntries : limits.assessments;
  const progress = type === 'journal' ? featureLimits.journalProgress : featureLimits.assessmentProgress;

  if (isUnlimited) {
    return (
      <Badge variant="secondary" className={`bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 ${className}`}>
        Unlimited
      </Badge>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-400">
          {type === 'journal' ? 'Journal Entries' : 'Assessments'}
        </span>
        <span className="text-gray-600 dark:text-gray-400">
          {usage.used}/{usage.max}
        </span>
      </div>
      <Progress value={progress} className="h-2" />
      {progress >= 80 && (
        <p className="text-xs text-amber-600 dark:text-amber-400">
          {progress >= 100 ? 'Limit reached' : 'Approaching limit'}
        </p>
      )}
    </div>
  );
}