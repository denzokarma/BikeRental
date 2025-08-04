import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Statistics, InsertStatistics } from "@shared/schema";

export function useStatistics() {
  return useQuery<Statistics>({
    queryKey: ["/api/statistics"],
  });
}

export function useUpdateStatistics() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (statsData: InsertStatistics) => {
      const res = await apiRequest("PUT", "/api/statistics", statsData);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/statistics"] });
    },
  });
}