import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { adminService } from "../../services/admin.service";
import { adminKeys } from "../../utils/adminKeys";
import type { GetCandidatesParams } from "../../types/admin";

export function useCandidates(params?: GetCandidatesParams) {
  return useQuery({
    queryKey: adminKeys.candidateList(params),

    queryFn: async () => {
      const res = await adminService.getCandidates(params);
      return res.data;
    },

    placeholderData: keepPreviousData,
  });
}
