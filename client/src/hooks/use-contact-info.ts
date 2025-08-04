import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { ContactInfo, InsertContactInfo } from "@shared/schema";

export function useContactInfo() {
  return useQuery<ContactInfo>({
    queryKey: ["/api/contact-info"],
  });
}

export function useUpdateContactInfo() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (contactData: InsertContactInfo) => {
      const res = await apiRequest("PUT", "/api/contact-info", contactData);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contact-info"] });
    },
  });
}