export interface DashboardSummary {
  totalRecruiters: number;
  totalCandidates: number;
  totalJobs: number;
  publishedJobs: number;
  draftJobs: number;
  totalMatches: number;
}

export interface RecentRecruiter {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
}

export interface RecentCandidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
}

export interface RecentJob {
  id: string;
  title: string;
  description: string;
  location: string;
  minExperience: number;
  maxExperience: number;
  isPublished: boolean;
  createdAt: string;
}

export interface AdminDashboardResponse {
  summary: DashboardSummary;
  recentRecruiters: RecentRecruiter[];
  recentCandidates: RecentCandidate[];
  recentJobs: RecentJob[];
}

export interface Recruiter {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RecruitersResponse {
  data: Recruiter[];
  meta: {
    totalCount: number;
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

export interface GetRecruitersParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface RecruiterDetails {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: string;

  stats: {
    totalJobs: number;
    publishedJobs: number;
    draftJobs: number;
    totalMatches: number;
  };

  recentJobs: RecruiterJob[];
}

export interface RecruiterJob {
  id: string;
  title: string;
  location: string;
  minExperience: number;
  maxExperience: number;
  isPublished: boolean;
  createdAt: string;
}

export interface AdminJob {
  id: string;
  title: string;
  description: string;
  location: string;
  minExperience: number;
  maxExperience: number;
  isPublished: boolean;
  expiresAt: string;
  createdAt: string;
  updatedAt: string;
  recruiterId: string;
  skills: string[];
}

export interface Candidate {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  currentTitle: string;
  yearsExperience: number;
  location: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    email: string;
    role: string;
    isActive: string;
  };
}

export interface CandidatesResponse {
  data: Candidate[];
  meta: {
    totalCount: number;
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

export interface GetCandidatesParams {
  page?: number;
  limit?: number;
  search?: string;
}
