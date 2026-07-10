import api from "../lib/api";
import type {
  CandidateDashboardResponse,
  CandidateProfile,
  GetRecommendedJobsParams,
  RecommendedJobs,
  UpdateCandidateProfileDto,
} from "../types/candidate";

export async function getCandidateDashboard() {
  const { data } = await api.get<CandidateDashboardResponse>(
    "/candidates/dashboard",
  );

  return data;
}

export async function getCandidateProfile() {
  const { data } = await api.get<CandidateProfile>("/candidates/profile");
  return data;
}

export async function updateCandidateProfile(
  payload: UpdateCandidateProfileDto,
) {
  const { data } = await api.patch("/candidates/profile", payload);
  return data;
}

export async function getRecommendedJobs(
  params?: GetRecommendedJobsParams,
): Promise<RecommendedJobs> {
  const { data } = await api.get<RecommendedJobs>(
    "/candidates/recommended-jobs",
    { params },
  );

  return data;
}
