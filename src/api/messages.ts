import { apiRequest } from "./client";
import type { ChatDetails, ChatListItem, ChatMessage } from "@/src/types/message";

export async function getChats(tab: "my" | "games" | "general" = "my", search = "") {
  const qs = new URLSearchParams({ tab });
  if (search) qs.set("search", search);
  return apiRequest<{ chats: ChatListItem[] }>(`/api/chats?${qs.toString()}`);
}

export async function getChat(chatId: string) {
  return apiRequest<{ chat: ChatDetails }>(`/api/chats/${chatId}`);
}

export async function sendMessage(chatId: string, text: string, attachedEventId?: string | null) {
  return apiRequest<{ ok: boolean; message: ChatMessage }>(`/api/chats/${chatId}/messages`, {
    method: "POST",
    body: { text, attachedEventId: attachedEventId || null }
  });
}

export async function ensureSupportChat() {
  return apiRequest<{ chat: { id: string } }>("/api/chats/support", { method: "POST" });
}
