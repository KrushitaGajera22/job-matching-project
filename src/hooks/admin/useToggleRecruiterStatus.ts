import { useMutation, useQueryClient } from "@tanstack/react-query";

import { adminService } from "../../services/admin.service";
import { adminKeys } from "../../utils/adminKeys";
import { showSuccess } from "../../utils/notify";
import type { RecruiterDetails } from "../../types/admin";

type ToggleRecruiterStatusRequest = {
  id: string;
  isActive: boolean;
};

export function useToggleRecruiterStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: ToggleRecruiterStatusRequest) =>
      adminService.toggleRecruiterStatus(id, isActive),

    // Optimistic Update
    onMutate: async ({ id, isActive }) => {
      await queryClient.cancelQueries({
        queryKey: adminKeys.recruiter(id),
      });

      const previousRecruiter = queryClient.getQueryData<RecruiterDetails>(
        adminKeys.recruiter(id),
      );

      queryClient.setQueryData<RecruiterDetails>(
        adminKeys.recruiter(id),
        (old) => {
          if (!old) return old;

          return {
            ...old,
            isActive,
          };
        },
      );

      return { previousRecruiter };
    },

    // Rollback if API fails
    onError: (_error, variables, context) => {
      if (context?.previousRecruiter) {
        queryClient.setQueryData(
          adminKeys.recruiter(variables.id),
          context.previousRecruiter,
        );
      }
    },

    onSuccess: (_data, variables) => {
      showSuccess(
        variables.isActive
          ? "Recruiter activated successfully."
          : "Recruiter deactivated successfully.",
      );
    },

    // Refetch latest data
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({
        queryKey: adminKeys.recruiter(variables.id),
      });

      queryClient.invalidateQueries({
        queryKey: adminKeys.recruiters(),
      });
    },
  });
}
