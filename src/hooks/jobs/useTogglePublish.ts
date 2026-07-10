import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { JobsResponse, TogglePublishRequest } from "../../types/job";
import { jobService } from "../../services/job.service";
import { jobKeys } from "../../utils/jobKeys";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export const useTogglePublish = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TogglePublishRequest) =>
      jobService.togglePublish(data).then((res) => res.data),

    // 👇 ADD IT HERE (THIS IS THE CORRECT PLACE)
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: jobKeys.lists() });

      const previous = queryClient.getQueriesData<JobsResponse>({
        queryKey: jobKeys.lists(),
      });

      queryClient.setQueriesData<JobsResponse>(
        { queryKey: jobKeys.lists() },
        (old) => {
          if (!old) return old;

          return {
            ...old,
            data: old.data.map((job) =>
              job.id === variables.id
                ? { ...job, isPublished: variables.isPublished }
                : job,
            ),
          };
        },
      );

      return { previous };
    },

    onSuccess: () => {
      showSuccess("Job status updated successfully.");
    },

    onError: (error, _variables, context) => {
      if (context?.previous) {
        context.previous.forEach(([key, data]) => {
          queryClient.setQueryData(key, data);
        });
      }
      if (axios.isAxiosError(error)) {
        showError(
          error.response?.data?.message ?? "Failed to update job status.",
        );
      } else {
        showError("Failed to update job status.");
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    },
  });
};
