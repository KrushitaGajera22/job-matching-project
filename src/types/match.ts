export type Match = {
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

export type MatchesResponse = {
  data: Match[];

  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type MatchQuery = {
  page?: number;
  limit?: number;
};
