import { z } from "zod";

export const skillSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Skill name must be at least 2 characters.")
    .max(100, "Skill name cannot exceed 100 characters."),
});

export type SkillFormData = z.infer<typeof skillSchema>;
