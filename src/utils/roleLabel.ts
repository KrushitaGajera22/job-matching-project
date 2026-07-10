import { Role } from "../types/auth";

export function getRoleLabel(role: Role) {
  switch (role) {
    case Role.ADMIN:
      return "Administrator";

    case Role.RECRUITER:
      return "Recruiter";

    case Role.CANDIDATE:
      return "Candidate";

    default:
      return role;
  }
}
