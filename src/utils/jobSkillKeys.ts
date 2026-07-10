export const jobSkillKeys = {
  all: ["skills"] as const,

  lists: () => [...jobSkillKeys.all, "list"] as const,

  list: () => [...jobSkillKeys.lists()] as const,

  jobSkills: (jobId: string) => [...jobSkillKeys.all, "job", jobId] as const,
};
