import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { userService } from "../../services/user.service";
import { userKeys } from "../../utils/userKeys";
import { Role } from "../../types/auth";

export const useProfile = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: userKeys.profile(user?.role, user?.id),

    queryFn: async () => {
      const res = await userService.getProfile();
      return res.data;
    },

    enabled:
      !!user && (user.role === Role.RECRUITER || user.role === Role.ADMIN),

    staleTime: 1000 * 60 * 5,
  });
};
