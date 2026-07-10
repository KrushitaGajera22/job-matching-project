import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import { userService } from "../../services/user.service";
import { userKeys } from "../../utils/userKeys";
import type { UpdateProfileRequest } from "../../types/user";
import { showSuccess } from "../../utils/notify";

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: (data: UpdateProfileRequest) =>
      userService.updateProfile(data).then((res) => res.data),

    onSuccess: (updatedProfile) => {
      queryClient.setQueryData(
        userKeys.profile(user?.role, user?.id),
        updatedProfile,
      );

      queryClient.invalidateQueries({
        queryKey: userKeys.profile(user?.role, user?.id),
      });

      showSuccess("Profile updated successfully.");
    },
  });
};
