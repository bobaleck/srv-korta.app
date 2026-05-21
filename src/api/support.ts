import { apiRequest } from "./client";

export async function getMyOwnerApplication() {
  return apiRequest<{ application: unknown | null }>("/api/club-owner-applications/my");
}

export async function createOwnerApplication(payload: Record<string, unknown>) {
  return apiRequest<{ ok: boolean; application: unknown }>("/api/club-owner-applications", { method: "POST", body: payload });
}

export async function getAdminTickets() {
  return apiRequest<{ tickets: unknown[] }>("/api/admin/tickets");
}

export async function getOwnerApplications() {
  return apiRequest<{ applications: unknown[] }>("/api/admin/club-owner-applications");
}
