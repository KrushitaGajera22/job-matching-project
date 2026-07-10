import { useQuery } from "@tanstack/react-query";
import { adminService } from "../../services/admin.service";
import { adminKeys } from "../../utils/adminKeys";

export function useCandidate(id: string) {
  return useQuery({
    queryKey: adminKeys.candidate(id),

    queryFn: async () => {
      const res = await adminService.getCandidate(id);
      return res.data;
    },

    enabled: !!id,
  });
}
