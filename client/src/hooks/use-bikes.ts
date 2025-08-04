import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Bike, InsertBike } from "@shared/schema";

export function useBikes() {
  return useQuery<Bike[]>({
    queryKey: ["/api/bikes"],
  });
}

export function useBike(id: number) {
  return useQuery<Bike>({
    queryKey: ["/api/bikes", id],
    enabled: !!id,
  });
}

export function useCreateBike() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (bikeData: InsertBike) => {
      const res = await apiRequest("POST", "/api/bikes", bikeData);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bikes"] });
    },
  });
}

export function useUpdateBike() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertBike> }) => {
      const res = await apiRequest("PUT", `/api/bikes/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bikes"] });
    },
  });
}

export function useDeleteBike() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/bikes/${id}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bikes"] });
    },
  });
}
