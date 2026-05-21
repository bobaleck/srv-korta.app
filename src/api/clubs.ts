import { apiRequest } from "./client";
import type { Club } from "@/src/types/club";

export async function getClubs(params: { city?: string; search?: string } = {}) {
  const qs = new URLSearchParams();
  if (params.city && params.city !== "Россия") qs.set("city", params.city);
  if (params.search) qs.set("search", params.search);
  return apiRequest<{ clubs: Club[] }>(`/api/clubs${qs.toString() ? `?${qs}` : ""}`);
}

export async function getClub(id: string) {
  return apiRequest<{ club: Club }>(`/api/clubs/${id}`);
}

export async function getClubReviews(id: string) {
  return apiRequest<{ reviews: unknown[] }>(`/api/clubs/${id}/reviews`);
}
