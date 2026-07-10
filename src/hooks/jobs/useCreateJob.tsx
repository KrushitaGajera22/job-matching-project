import { useMutation, useQueryClient } from "@tanstack/react-query";
import { jobService } from "../../services/job.service";
import { jobKeys } from "../../utils/jobKeys";
import type { CreateJobRequest } from "../../types/job";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateJobRequest) =>
      jobService.createJob(data).then((res) => res.data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: jobKeys.lists(),
      });
      showSuccess("Job created successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to create job.");
      } else {
        showError("Failed to create job.");
      }
    },
  });
};
