import { useQuery } from "@tanstack/react-query";
import { getChat } from "@/src/api/messages";

export function useLiveMessages(chatId?: string | null) {
  return useQuery({
    queryKey: ["chat", chatId],
    queryFn: () => getChat(chatId || ""),
    enabled: Boolean(chatId),
    refetchInterval: 3000
  });
}
