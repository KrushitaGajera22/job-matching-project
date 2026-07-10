import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { Role } from "../../types/auth";
import { getCandidateProfile } from "../../services/candidate.service";

export function useCandidateProfile() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["candidate-profile", user?.id],
    queryFn: getCandidateProfile,

    enabled: !!user && user.role === Role.CANDIDATE,

    staleTime: 1000 * 60 * 5,
  });
}
