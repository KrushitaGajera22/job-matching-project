export const userKeys = {
  all: ["user"] as const,

  profile: (userRole?: string, userId?: string) =>
    [...userKeys.all, "profile", userId, userRole] as const,
};
