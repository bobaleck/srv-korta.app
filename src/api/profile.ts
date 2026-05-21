import { apiRequest } from "./client";
import type { CurrentUser } from "@/src/types/user";

export async function getProfile() {
  return apiRequest<{ user: CurrentUser }>("/api/profile");
}

export async function updateProfile(payload: Partial<CurrentUser>) {
  return apiRequest<{ ok: boolean; user: CurrentUser }>("/api/profile", { method: "PATCH", body: payload });
}
