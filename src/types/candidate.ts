export interface CandidateDashboardSummary {
  recommendedJobsCount: number;
  resumeUploaded: boolean;
  profileScore: number;
}

export interface RecommendedMatch {
  id: string;
  jobId: string;
  candidateId: string;
  vectorScore: number;
  skillScore: number;
  experienceScore: number;
  finalScore: number;
  job: {
    id: string;
    title: string;
    location: string;
  };
}

export interface CandidateDashboardResponse {
  summary: CandidateDashboardSummary;
  recommendedMatches: RecommendedMatch[];
  skills: string[];
}

export interface CandidateProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone: string;
  location: string;
  currentTitle: string;
  yearsExperience: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateCandidateProfileDto {
  firstName: string;
  lastName: string;
  phone: string;
  location: string;
  currentTitle: string;
  yearsExperience: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface RecommendedJob {
  id: string;
  jobId: string;
  candidateId: string;
  vectorScore: number;
  skillScore: number;
  experienceScore: number;
  finalScore: number;
  job: {
    id: string;
    title: string;
    description: string;
    location: string;
    minExperience: number;
    maxExperience: number;
  };
}

export interface RecommendedJobs {
  data: RecommendedJob[];
  meta: PaginationMeta;
}

export interface GetRecommendedJobsParams {
  page?: number;
  limit?: number;
  search?: string;
}
