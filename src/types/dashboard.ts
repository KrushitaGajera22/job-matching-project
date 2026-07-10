export type DashboardStats = {
  totalJobsCount: number;
  draftJobsCount: number;
  activeJobsCount: number;
  recentJobs: DashboardJob[];
  topMatches: DashboardMatch[];
};

export type DashboardJob = {
  id: string;
  title: string;
  isPublished: boolean;
  createdAt: string;
};

export type DashboardMatch = {
  id: string;
  jobId: string;
  candidateId: string;
  vectorScore: number;
  skillScore: number;
  experienceScore: number;
  finalScore: number;

  candidate: {
    id: string;
    firstName: string;
    lastName: string;
  };

  job: {
    id: string;
    title: string;
  };
};
