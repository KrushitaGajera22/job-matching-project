export interface Job {
  id: string;
  title: string;
  location: string;
  description: string;
  minExperience: number;
  maxExperience: number;
  expiresAt: string | null;
  createdAt: string;
  isPublished: boolean;
  skills?: string[];
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface JobsResponse {
  data: Job[];
  meta: PaginationMeta;
}

export interface GetJobsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface CreateJobRequest {
  title: string;
  description: string;
  location: string;
  minExperience: number;
  maxExperience: number;
  expiresAt?: string;
}

export interface TogglePublishRequest {
  id: string;
  isPublished: boolean;
}

export interface MatchedCandidate {
  rank: number;
  candidateId: string;
  firstName: string;
  lastName: string;
  yearsExperience: number;

  vectorScore: number;
  skillScore: number;
  experienceScore: number;

  finalScore: number;
  matchPercentage: number;

  strengths: string[];
  gaps: string[];
  pitch: string;
}

export interface MatchedCandidatesResponse {
  jobId: string;
  totalMatches: number;
  topCandidates: MatchedCandidate[];
}
