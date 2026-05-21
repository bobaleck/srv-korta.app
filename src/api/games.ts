import { apiRequest } from "./client";
import type { KortaEvent } from "@/src/types/event";

export type GamesFilters = {
  city?: string;
  date?: string;
  time?: string;
  types?: string[];
  ratingMin?: number | null;
  ratingMax?: number | null;
  format?: string;
};

function query(filters: GamesFilters) {
  const params = new URLSearchParams();
  if (filters.city) params.set("city", filters.city);
  if (filters.date) params.set("date", filters.date);
  if (filters.time) params.set("time", filters.time);
  if (filters.types?.length) params.set("types", filters.types.join(","));
  if (filters.ratingMin) params.set("ratingMin", String(filters.ratingMin));
  if (filters.ratingMax) params.set("ratingMax", String(filters.ratingMax));
  if (filters.format) params.set("format", filters.format);
  return params.toString();
}

export async function getEvents(filters: GamesFilters) {
  const qs = query(filters);
  return apiRequest<{ events: KortaEvent[] }>(`/api/events${qs ? `?${qs}` : ""}`);
}

export async function createEvent(payload: Record<string, unknown>) {
  return apiRequest<{ ok: boolean; event: KortaEvent }>("/api/events/create", { method: "POST", body: payload });
}

export async function joinEvent(id: string) {
  return apiRequest<{ ok: boolean }>(`/api/events/${id}/join`, { method: "POST" });
}

export async function leaveEvent(id: string) {
  return apiRequest<{ ok: boolean }>(`/api/events/${id}/leave`, { method: "POST" });
}
