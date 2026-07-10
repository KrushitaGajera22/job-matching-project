export interface Recruiter {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isActive: boolean;
  createdAt: string;
}

export interface CreateRecruiterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}
