import api from "../lib/api";
import type {
  UserProfile,
  UpdateProfileRequest,
  ChangePasswordRequest,
} from "../types/user";

export const userService = {
  getProfile: () => api.get<UserProfile>("/users/profile"),

  updateProfile: (data: UpdateProfileRequest) =>
    api.patch<UserProfile>("/users/profile", data),

  changePassword: (data: ChangePasswordRequest) =>
    api.post("/auth/change-password", data),
};
