import { useQuery } from "@tanstack/react-query";

import { adminService } from "../../services/admin.service";
import { adminKeys } from "../../utils/adminKeys";

export function useAdminDashboard() {
  return useQuery({
    queryKey: adminKeys.dashboard(),
    queryFn: adminService.getDashboard,
    staleTime: 1000 * 60 * 5,
  });
}
