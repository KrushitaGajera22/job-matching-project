import api from "../lib/api";
import type { CandidateJob } from "../types/candidate-job";

export async function getCandidateJob(id: string) {
  const { data } = await api.get<CandidateJob>(`/candidates/job/${id}`);
  return data;
}
