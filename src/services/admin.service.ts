import api from "../lib/api";
import type {
  AdminDashboardResponse,
  AdminJob,
  CandidatesResponse,
  GetCandidatesParams,
  GetRecruitersParams,
  RecruiterDetails,
  RecruitersResponse,
} from "../types/admin";

export const adminService = {
  getDashboard: async () => {
    const { data } = await api.get<AdminDashboardResponse>(
      "/users/admin/dashboard",
    );

    return data;
  },

  getRecruiters: async (params?: GetRecruitersParams) => {
    const { data } = await api.get<RecruitersResponse>("/users/recruiters", {
      params,
    });

    return data;
  },

  getRecruiter(id: string) {
    return api.get<RecruiterDetails>(`/users/recruiter/${id}`);
  },

  toggleRecruiterStatus(id: string, isActive: boolean) {
    return api.patch(`/users/active-deactive-user`, {
      id,
      isActive,
    });
  },

  getJob(id: string) {
    return api.get<AdminJob>(`/jobs/${id}`);
  },

  getCandidates(params?: GetCandidatesParams) {
    return api.get<CandidatesResponse>("/users/candidates", {
      params,
    });
  },

  getCandidate(id: string) {
    return api.get(`/users/candidate/${id}`);
  },

  toggleCandidateStatus(data: { id: string; isActive: boolean }) {
    return api.patch(`/users/active-deactive-user`, data);
  },
};
