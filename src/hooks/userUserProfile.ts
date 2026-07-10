import { useAuth } from "../context/AuthContext";
import { Role } from "../types/auth";
import { useCandidateProfile } from "./candidate/useCandidateProfile";
import { useProfile } from "./profile/useProfile";

export function useUserProfile() {
  const { user } = useAuth();

  const userProfile = useProfile();
  const candidate = useCandidateProfile();

  switch (user?.role) {
    case Role.ADMIN:
    case Role.RECRUITER:
      return userProfile;

    case Role.CANDIDATE:
      return candidate;

    default:
      return {
        data: undefined,
        isLoading: false,
      };
  }
}
