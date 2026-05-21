import { Pressable, Text, View } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { KortaAvatar } from "@/src/components/ui/KortaAvatar";
import { typography } from "@/src/constants/typography";
import type { ChatListItem as ChatItem } from "@/src/types/message";

export function ChatListItem({ chat, onPress }: { chat: ChatItem; onPress: () => void }) {
  const theme = useKortaTheme();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ flexDirection: "row", gap: 12, padding: 12, borderRadius: 8, backgroundColor: theme.surface, borderWidth: 1, borderColor: theme.border, opacity: pressed ? 0.84 : 1 })}>
      <KortaAvatar name={chat.title} url={chat.avatarUrl} />
      <View style={{ flex: 1, gap: 3 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", gap: 8 }}>
          <Text style={{ ...typography.label, color: theme.text, flex: 1 }}>{chat.title}</Text>
          {chat.unreadCount ? <Text style={{ ...typography.small, color: theme.accent }}>{chat.unreadCount}</Text> : null}
        </View>
        <Text numberOfLines={1} style={{ ...typography.small, color: theme.muted }}>{chat.lastMessage || chat.subtitle || chat.badge}</Text>
      </View>
    </Pressable>
  );
}
