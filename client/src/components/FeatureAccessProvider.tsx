import React, { createContext, useContext, useState } from "react";
import { useFeatureAccess, useUsageStats } from "@/hooks/useFeatureAccess";
import UpgradePrompt from "./UpgradePrompt";
import type { FeatureAccess, UsageStats } from "@/hooks/useFeatureAccess";

interface FeatureAccessContextType {
  featureAccess: FeatureAccess | undefined;
  usageStats: UsageStats | undefined;
  isLoading: boolean;
  showUpgradePrompt: (feature: "journal" | "assessment") => void;
  canCreateJournalEntry: () => boolean;
  canTakeAssessment: () => boolean;
}

const FeatureAccessContext = createContext<FeatureAccessContextType | undefined>(undefined);

export function FeatureAccessProvider({ children }: { children: React.ReactNode }) {
  const { data: featureAccess, isLoading: featureLoading } = useFeatureAccess();
  const { data: usageStats, isLoading: usageLoading } = useUsageStats();
  const [upgradePrompt, setUpgradePrompt] = useState<{
    isOpen: boolean;
    feature: "journal" | "assessment";
  }>({ isOpen: false, feature: "journal" });

  const showUpgradePrompt = (feature: "journal" | "assessment") => {
    setUpgradePrompt({ isOpen: true, feature });
  };

  const canCreateJournalEntry = () => {
    return featureAccess?.canCreateJournalEntry ?? true; // Default to true to prevent blocking
  };

  const canTakeAssessment = () => {
    return featureAccess?.canTakeAssessment ?? true; // Default to true to prevent blocking
  };

  return (
    <FeatureAccessContext.Provider
      value={{
        featureAccess,
        usageStats,
        isLoading: featureLoading || usageLoading,
        showUpgradePrompt,
        canCreateJournalEntry,
        canTakeAssessment,
      }}
    >
      {children}
      
      {/* Only show upgrade prompt when explicitly triggered, not by default */}
      {upgradePrompt.isOpen && featureAccess && !featureLoading && (
        <UpgradePrompt
          isOpen={upgradePrompt.isOpen}
          onClose={() => setUpgradePrompt({ ...upgradePrompt, isOpen: false })}
          featureBlocked={upgradePrompt.feature}
          currentUsage={usageStats}
        />
      )}
    </FeatureAccessContext.Provider>
  );
}

export function useFeatureAccessContext() {
  const context = useContext(FeatureAccessContext);
  if (context === undefined) {
    throw new Error("useFeatureAccessContext must be used within a FeatureAccessProvider");
  }
  return context;
}