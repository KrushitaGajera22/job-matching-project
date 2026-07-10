import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCandidateSkills } from "../../services/candidate-skill.service";
import { showSuccess } from "../../utils/notify";

export function useUpdateCandidateSkills() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCandidateSkills,

    onSuccess: () => {
      showSuccess("Skills updated successfully");

      queryClient.invalidateQueries({
        queryKey: ["candidate-skills"],
      });

      queryClient.invalidateQueries({
        queryKey: ["candidate-dashboard"],
      });
    },
  });
}
