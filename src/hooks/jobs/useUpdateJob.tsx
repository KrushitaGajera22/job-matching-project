import { useMutation, useQueryClient } from "@tanstack/react-query";
import { jobService } from "../../services/job.service";
import { jobKeys } from "../../utils/jobKeys";
import type { CreateJobRequest, Job } from "../../types/job";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export const useUpdateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<CreateJobRequest> & { id: string }) =>
      jobService.updateJob(data).then((res) => res.data),

    onSuccess: (updatedJob: Job) => {
      queryClient.setQueryData(jobKeys.detail(updatedJob.id), updatedJob);

      queryClient.invalidateQueries({
        queryKey: jobKeys.lists(),
      });

      showSuccess("Job updated successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to update job.");
      } else {
        showError("Failed to update job.");
      }
    },
  });
};
