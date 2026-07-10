import { z } from "zod";

export const candidateProfileSchema = z.object({
  firstName: z.string().trim().min(2),
  lastName: z.string().trim().min(2),
  phone: z.string().trim().min(10, "Phone number is required"),
  location: z.string().trim().min(2),
  currentTitle: z.string().trim().min(2),
  yearsExperience: z.number().min(0).max(50),
});

export type CandidateProfileFormData = z.infer<typeof candidateProfileSchema>;
