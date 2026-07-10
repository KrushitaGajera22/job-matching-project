import { useMutation, useQueryClient } from "@tanstack/react-query";
import { skillService } from "../../services/skill.service";
import { skillKeys } from "../../utils/skillKeys";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export function useToggleSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: skillService.toggleSkill,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: skillKeys.all,
      });

      showSuccess(
        variables.isActive
          ? "Skill activated successfully."
          : "Skill deactivated successfully.",
      );
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to update skill");
      } else {
        showError("Failed to update skill");
      }
    },
  });
}
