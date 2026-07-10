import { useMutation, useQueryClient } from "@tanstack/react-query";
import { skillService } from "../../services/skill.service";
import { skillKeys } from "../../utils/skillKeys";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export function useUpdateSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) =>
      skillService.updateSkill({ id, name }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: skillKeys.all,
      });

      showSuccess("Skill updated successfully.");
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
