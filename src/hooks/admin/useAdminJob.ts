import { useQuery } from "@tanstack/react-query";
import { adminService } from "../../services/admin.service";

export function useAdminJob(id: string) {
  return useQuery({
    queryKey: ["admin-job", id],

    queryFn: async () => {
      const res = await adminService.getJob(id);
      return res.data;
    },

    enabled: !!id,
  });
}
