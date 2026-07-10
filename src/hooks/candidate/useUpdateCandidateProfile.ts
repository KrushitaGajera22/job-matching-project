import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCandidateProfile } from "../../services/candidate.service";
import { showSuccess } from "../../utils/notify";

export function useUpdateCandidateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCandidateProfile,

    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["candidate-profile"],
      });

      queryClient.invalidateQueries({
        queryKey: ["candidate-dashboard"],
      });

      showSuccess("Profile updated successfully.");
    },
  });
}
