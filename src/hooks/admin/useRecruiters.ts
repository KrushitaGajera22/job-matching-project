import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { adminService } from "../../services/admin.service";
import { adminKeys } from "../../utils/adminKeys";
import type { GetRecruitersParams } from "../../types/admin";

export function useRecruiters(params?: GetRecruitersParams) {
  return useQuery({
    queryKey: adminKeys.recruiterList(params),

    queryFn: () => adminService.getRecruiters(params),

    placeholderData: keepPreviousData,
  });
}
