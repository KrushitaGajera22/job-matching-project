import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadResume } from "../../services/resume.service";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export function useUploadResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadResume,

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["resume"],
      });

      queryClient.invalidateQueries({
        queryKey: ["candidate-dashboard"],
      });

      showSuccess(data.message ?? "Resume uploaded successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to upload resume.");
      } else {
        showError("Failed to upload resume.");
      }
    },
  });
}
