import type { CurrentUser } from "./user";

export type KortaEvent = {
  id: string;
  type: "game" | "tournament" | "training" | string;
  title: string;
  city: string;
  date: string;
  startTime: string;
  endTime?: string | null;
  status: string;
  price?: number | null;
  maxPlayers: number;
  participantsCount?: number;
  levelMin?: string | null;
  levelMax?: string | null;
  description?: string | null;
  club?: { id: string; name: string; address?: string; coverImageUrl?: string | null } | null;
  court?: { id?: string; name: string; type?: string | null } | null;
  participants?: CurrentUser[];
  chatId?: string | null;
  isParticipant?: boolean;
  isCreator?: boolean;
};
