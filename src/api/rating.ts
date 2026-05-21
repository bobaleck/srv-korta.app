import { apiRequest } from "./client";
import type { CurrentUser } from "@/src/types/user";

export async function getRating(params: { city?: string; tab?: "single" | "pair"; search?: string } = {}) {
  const qs = new URLSearchParams();
  if (params.city && params.city !== "Россия") qs.set("city", params.city);
  if (params.tab) qs.set("tab", params.tab);
  if (params.search) qs.set("search", params.search);
  return apiRequest<{ users: CurrentUser[] }>(`/api/rating${qs.toString() ? `?${qs}` : ""}`);
}
