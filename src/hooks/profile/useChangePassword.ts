import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { userService } from "../../services/user.service";
import type { ChangePasswordRequest } from "../../types/user";
import { useAuth } from "../../context/AuthContext";
import { showError, showSuccess } from "../../utils/notify";

export function useChangePassword() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  return useMutation({
    mutationFn: (data: ChangePasswordRequest) =>
      userService.changePassword(data),

    onSuccess: () => {
      showSuccess("Password changed successfully. Please login again.");

      // Give the user a moment to read the toast
      setTimeout(() => {
        logout();
        navigate("/login", { replace: true });
      }, 1200);
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(
          error.response?.data?.message ?? "Failed to change password.",
        );
      } else {
        showError("Failed to change password.");
      }
    },
  });
}
