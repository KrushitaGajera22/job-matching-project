import api from "../lib/api";
import type { CreateRecruiterRequest } from "../utils/recruiter";

export const recruiterService = {
  createRecruiter(data: CreateRecruiterRequest) {
    return api.post("/auth/recruiter", data);
  },
};
