import { useUser } from "@clerk/clerk-react";
import { useQuery } from "@tanstack/react-query";
import { getQueryFn } from "@/lib/queryClient";
import type { User } from "@shared/schema";

export function useAuth() {
  const { user: clerkUser, isLoaded: clerkLoaded } = useUser();
  
  // Fetch our app's user data when Clerk user is available
  const { data: user, isLoading: userDataLoading } = useQuery<User>({
    queryKey: ["/api/auth/user"],
    queryFn: getQueryFn({ on401: "returnNull" }),
    enabled: !!clerkUser,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    user,
    isLoading: !clerkLoaded || (clerkUser && userDataLoading),
    isAuthenticated: !!clerkUser,
  };
}
