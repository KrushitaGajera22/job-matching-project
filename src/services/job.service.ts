import api from "../lib/api";
import type {
  CreateJobRequest,
  GetJobsParams,
  Job,
  JobsResponse,
  TogglePublishRequest,
} from "../types/job";

export const jobService = {
  getJobs: (params?: GetJobsParams) =>
    api.get<JobsResponse>("/jobs/jobs", { params }),

  getJob: (id: string) => api.get<Job>(`/jobs/${id}`),

  createJob: (data: CreateJobRequest) => api.post<Job>("/jobs", data),

  updateJob: (data: Partial<CreateJobRequest> & { id: string }) =>
    api.patch<Job>("/jobs", data),

  deleteJob: (id: string) => api.delete<{ success: boolean }>(`/jobs/${id}`),

  togglePublish: (data: TogglePublishRequest) =>
    api.patch<Job>("/jobs/update-flag", data),
};
