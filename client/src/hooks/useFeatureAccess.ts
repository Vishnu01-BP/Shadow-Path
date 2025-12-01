import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export interface FeatureAccess {
  canCreateJournalEntry: boolean;
  canTakeAssessment: boolean;
  journalEntriesRemaining: number | null; // null = unlimited
  assessmentsRemaining: number | null; // null = unlimited
  planName: string;
  needsUpgrade: boolean;
}

export interface UsageStats {
  journalEntriesUsed: number;
  assessmentsUsed: number;
  month: number;
  year: number;
}

export function useFeatureAccess() {
  return useQuery({
    queryKey: ["/api/feature-access"],
    queryFn: async (): Promise<FeatureAccess> => {
      const response = await apiRequest("GET", "/api/feature-access");
      if (!response.ok) {
        throw new Error("Failed to fetch feature access");
      }
      return response.json();
    },
  });
}

export function useUsageStats() {
  return useQuery({
    queryKey: ["/api/usage-stats"],
    queryFn: async (): Promise<UsageStats> => {
      const response = await apiRequest("GET", "/api/usage-stats");
      if (!response.ok) {
        throw new Error("Failed to fetch usage stats");
      }
      return response.json();
    },
  });
}

export function useSubscriptionPlans() {
  return useQuery({
    queryKey: ["/api/subscription/plans"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/subscription/plans");
      if (!response.ok) {
        throw new Error("Failed to fetch subscription plans");
      }
      return response.json();
    },
  });
}