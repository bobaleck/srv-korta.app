import { apiRequest, setStoredCookie } from "./client";
import type { CurrentUser } from "@/src/types/user";

export type LoginPayload = { login: string; password: string };
export type RegisterPayload = {
  login: string;
  firstName: string;
  lastName: string;
  city: string;
  phone: string;
  password: string;
};

export async function login(payload: LoginPayload) {
  return apiRequest<{ ok: boolean; user: CurrentUser }>("/api/auth/login", { method: "POST", body: payload, skipAuth: true });
}

export async function register(payload: RegisterPayload) {
  return apiRequest<{ ok: boolean; user: CurrentUser }>("/api/auth/register", { method: "POST", body: payload, skipAuth: true });
}

export async function me() {
  return apiRequest<{ user: CurrentUser | null }>("/api/auth/me", { method: "GET" });
}

export async function logout() {
  try {
    await apiRequest<{ ok: boolean }>("/api/auth/logout", { method: "POST" });
  } finally {
    await setStoredCookie(null);
  }
}
