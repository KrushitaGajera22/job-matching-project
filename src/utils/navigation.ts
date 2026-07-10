import { Role } from "../types/auth";

export function getDashboardRoute(role: Role): string {
  switch (role) {
    case Role.ADMIN:
      return "/admin";

    case Role.RECRUITER:
      return "/recruiter";

    case Role.CANDIDATE:
      return "/candidate";

    default:
      return "/login";
  }
}
