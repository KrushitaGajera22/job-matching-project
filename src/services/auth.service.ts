import api from "../lib/api";
import type {
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  MessageResponse,
  RegisterRequest,
  ResetPasswordRequest,
} from "../types/auth";

export async function login(data: LoginRequest): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/auth/login", data);

  return response.data;
}
export const forgotPassword = (data: ForgotPasswordRequest) =>
  api.post<MessageResponse>("/auth/forgot-password", data);

export const resetPassword = (data: ResetPasswordRequest) =>
  api.post<MessageResponse>("/auth/reset-password", data);

export const register = (data: RegisterRequest) => {
  return api.post("/auth/register", data);
};
