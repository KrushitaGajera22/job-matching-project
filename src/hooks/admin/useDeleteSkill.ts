import { useMutation, useQueryClient } from "@tanstack/react-query";
import { skillService } from "../../services/skill.service";
import { skillKeys } from "../../utils/skillKeys";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export function useDeleteSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => skillService.deleteSkill(id),

    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: skillKeys.all,
      });

      showSuccess("Skill deleted successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to delete skill");
      } else {
        showError("Failed to delete skill");
      }
    },
  });
}
