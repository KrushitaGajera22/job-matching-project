import { useMutation, useQueryClient } from "@tanstack/react-query";
import { jobService } from "../../services/job.service";
import { jobKeys } from "../../utils/jobKeys";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export const useDeleteJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      jobService.deleteJob(id).then((res) => res.data),

    onSuccess: (_data, deletedId) => {
      queryClient.removeQueries({
        queryKey: jobKeys.detail(deletedId),
      });

      queryClient.invalidateQueries({
        queryKey: jobKeys.lists(),
      });

      showSuccess("Job deleted successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to delete job.");
      } else {
        showError("Failed to delete job.");
      }
    },
  });
};
