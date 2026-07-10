import api from "../lib/api";
import type { DashboardStats } from "../types/dashboard";

export async function getDashboard() {
  const { data } = await api.get<DashboardStats>("/jobs/dashboard");

  return data;
}
