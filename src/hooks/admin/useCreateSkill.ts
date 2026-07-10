import { useMutation, useQueryClient } from "@tanstack/react-query";
import { showError, showSuccess } from "../../utils/notify";
import { skillService } from "../../services/skill.service";
import { skillKeys } from "../../utils/skillKeys";
import type { CreateSkillsRequest } from "../../types/skill";
import axios from "axios";

export function useCreateSkill() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSkillsRequest) =>
      skillService.createSkills(data).then((res) => res.data),

    onSuccess: async () => {
      await queryClient.refetchQueries({
        queryKey: skillKeys.all,
      });

      showSuccess("Skills added successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to create skill");
      } else {
        showError("Failed to create skill");
      }
    },
  });
}
