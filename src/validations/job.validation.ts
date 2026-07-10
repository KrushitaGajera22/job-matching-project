import { z } from "zod";

export const createJobSchema = z
  .object({
    title: z.string().min(3, "Title is required"),
    location: z.string().min(2, "Location is required"),
    description: z
      .string()
      .min(20, "Description must be at least 20 characters"),
    minExperience: z.number().min(0, "Minimum experience is required"),
    maxExperience: z.number().min(0, "Maximum experience is required"),
    expiresAt: z.string().optional(),
  })
  .refine((data) => data.maxExperience >= data.minExperience, {
    message:
      "Maximum experience must be greater than or equal to minimum experience",
    path: ["maxExperience"],
  });

export type CreateJobForm = z.infer<typeof createJobSchema>;
