import { useMutation } from "@tanstack/react-query";

import { forgotPassword } from "../../services/auth.service";
import type { ForgotPasswordRequest } from "../../types/auth";
import { showError, showSuccess } from "../../utils/notify";
import axios from "axios";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (data: ForgotPasswordRequest) =>
      forgotPassword(data).then((res) => res.data),

    onSuccess: () => {
      showSuccess("Password reset link has been sent to your email.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to send link");
      } else {
        showError("Failed to send link");
      }
    },
  });
};
