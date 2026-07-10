import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminService } from "../../services/admin.service";
import { adminKeys } from "../../utils/adminKeys";
import { showSuccess } from "../../utils/notify";

export function useToggleCandidateStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminService.toggleCandidateStatus,

    onMutate: async ({ id, isActive }) => {
      await queryClient.cancelQueries({
        queryKey: adminKeys.candidate(id),
      });

      const previous = queryClient.getQueryData(adminKeys.candidate(id));

      queryClient.setQueryData(adminKeys.candidate(id), (old: any) =>
        old
          ? {
              ...old,
              user: {
                ...old.user,
                isActive,
              },
            }
          : old,
      );

      return { previous };
    },

    onError: (_err, variables, context) => {
      queryClient.setQueryData(
        adminKeys.candidate(variables.id),
        context?.previous,
      );
    },

    onSuccess: (_data, variables) => {
      showSuccess(
        variables.isActive
          ? "Candidate activated successfully."
          : "Candidate deactivated successfully.",
      );
    },
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({
        queryKey: adminKeys.candidate(variables.id),
      });

      queryClient.invalidateQueries({
        queryKey: adminKeys.candidates(),
      });
    },
  });
}
