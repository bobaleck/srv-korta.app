import type { CurrentUser } from "./user";

export type ChatListItem = {
  id: string;
  type: string;
  title: string;
  subtitle?: string;
  badge?: string;
  avatarUrl?: string | null;
  lastMessage?: string;
  updatedAt?: string;
  unreadCount?: number;
  isMember?: boolean;
  eventId?: string | null;
  clubId?: string | null;
};

export type ChatMessage = {
  id: string;
  body: string;
  createdAt: string;
  senderId?: string | null;
  sender?: CurrentUser | null;
  deletedAt?: string | null;
};

export type ChatDetails = ChatListItem & {
  messages?: ChatMessage[];
  members?: { user: CurrentUser }[];
};
