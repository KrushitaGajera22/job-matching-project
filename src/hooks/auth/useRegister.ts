import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { showError, showSuccess } from "../../utils/notify";
import type { RegisterRequest } from "../../types/auth";
import { register } from "../../services/auth.service";
import axios from "axios";

export function useRegister() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterRequest) =>
      register(data).then((res) => res.data),

    onSuccess: () => {
      showSuccess("Registration successful. Please login.");

      navigate("/login", {
        replace: true,
      });
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to register");
      } else {
        showError("Failed to register");
      }
    },
  });
}
