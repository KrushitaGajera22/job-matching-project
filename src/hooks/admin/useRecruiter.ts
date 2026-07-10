import { useQuery } from "@tanstack/react-query";
import { adminService } from "../../services/admin.service";
import { adminKeys } from "../../utils/adminKeys";

export function useRecruiter(id: string) {
  return useQuery({
    queryKey: adminKeys.recruiter(id),

    queryFn: async () => {
      const res = await adminService.getRecruiter(id);
      return res.data;
    },

    enabled: !!id,
  });
}
