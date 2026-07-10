export interface Skill {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SkillsResponse {
  data: Skill[];
  meta: {
    totalCount: number;
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

export interface GetSkillsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface CreateSkillsRequest {
  skills: string[];
}

export interface UpdateSkillRequest {
  id: string;
  name: string;
}

export interface ToggleSkillRequest {
  id: string;
  isActive: boolean;
}
