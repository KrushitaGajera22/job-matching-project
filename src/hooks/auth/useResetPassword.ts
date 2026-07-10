import { useMutation } from "@tanstack/react-query";

import { resetPassword } from "../../services/auth.service";
import type { ResetPasswordRequest } from "../../types/auth";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export const useResetPassword = () => {
  return useMutation({
    mutationFn: (data: ResetPasswordRequest) =>
      resetPassword(data).then((res) => res.data),

    onSuccess: () => {
      showSuccess("Password changed successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to update password");
      } else {
        showError("Failed to update password");
      }
    },
  });
};
