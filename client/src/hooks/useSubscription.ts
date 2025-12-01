import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export interface SubscriptionUsage {
  usage: {
    journalEntriesUsed: number;
    assessmentsUsed: number;
  } | null;
  subscriptionPlan: string;
  subscriptionStatus: string;
}

export function useSubscriptionUsage() {
  return useQuery({
    queryKey: ['/api/subscription/usage'],
    queryFn: async (): Promise<SubscriptionUsage> => {
      const response = await apiRequest('GET', '/api/subscription/usage');
      return response.json();
    },
  });
}

export function useSubscriptionPlans() {
  return useQuery({
    queryKey: ['/api/subscription/plans'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/subscription/plans');
      return response.json();
    },
  });
}

export function useCancelSubscription() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/subscription/cancel');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/subscription/usage'] });
    },
  });
}

export function useCustomerPortal() {
  return useMutation({
    mutationFn: async () => {
      const response = await apiRequest('GET', '/api/subscription/portal');
      const data = await response.json();
      window.open(data.url, '_blank');
      return data;
    },
  });
}

export function useFeatureLimits(subscriptionPlan: string, usage: any) {
  const limits = {
    free: {
      journalEntries: { max: 5, used: usage?.journalEntriesUsed || 0 },
      assessments: { max: 1, used: usage?.assessmentsUsed || 0 }
    },
    monthly: {
      journalEntries: { max: null, used: 0 }, // unlimited
      assessments: { max: null, used: 0 } // unlimited
    },
    yearly: {
      journalEntries: { max: null, used: 0 }, // unlimited
      assessments: { max: null, used: 0 } // unlimited
    }
  };

  const planLimits = limits[subscriptionPlan as keyof typeof limits] || limits.free;

  return {
    canCreateJournal: planLimits.journalEntries.max === null || 
                     planLimits.journalEntries.used < planLimits.journalEntries.max,
    canCreateAssessment: planLimits.assessments.max === null || 
                        planLimits.assessments.used < planLimits.assessments.max,
    journalProgress: planLimits.journalEntries.max ? 
                    (planLimits.journalEntries.used / planLimits.journalEntries.max) * 100 : 0,
    assessmentProgress: planLimits.assessments.max ? 
                       (planLimits.assessments.used / planLimits.assessments.max) * 100 : 0,
    limits: planLimits
  };
}

export function useUsageLimits() {
  const { data: subscriptionData } = useSubscriptionUsage();
  
  if (!subscriptionData) {
    return {
      canCreateJournal: false,
      canCreateAssessment: false,
      journalLimit: null,
      assessmentLimit: null,
      isLoading: true
    };
  }

  const { subscriptionPlan, usage } = subscriptionData;
  const featureLimits = useFeatureLimits(subscriptionPlan, usage);

  return {
    canCreateJournal: featureLimits.canCreateJournal,
    canCreateAssessment: featureLimits.canCreateAssessment,
    journalLimit: featureLimits.limits.journalEntries,
    assessmentLimit: featureLimits.limits.assessments,
    isLoading: false,
    subscriptionPlan
  };
}