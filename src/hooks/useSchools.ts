import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { schoolService } from "../services/school.service";

export const useGetSchools = (params?: {
  page?: number;
  limit?: number;
  search?: string;
  subscriptionPlan?: string;
  isActive?: boolean;
}) => {
  return useQuery({
    queryKey: ["schools", params],
    queryFn: () => schoolService.getSchools(params),
  });
};

export const useOnboardSchool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (schoolData: any) => schoolService.onboardSchool(schoolData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["schools"] });
    },
  });
};
