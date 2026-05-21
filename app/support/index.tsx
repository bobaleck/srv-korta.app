import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ensureSupportChat, getChat, sendMessage } from "@/src/api/messages";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaInput } from "@/src/components/ui/KortaInput";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { typography } from "@/src/constants/typography";
import { useAuth } from "@/src/hooks/useAuth";
import { useKortaTheme } from "@/src/hooks/useTheme";

const categories = [
  ["Для игроков", "/support/players"],
  ["Для клубов", "/support/clubs"],
  ["Для тренеров", "/support/coaches"],
  ["Рейтинг и результаты", "/support/rating"],
  ["Сообщения и чаты", "/support/messages"],
  ["Аккаунт и профиль", "/support/account"]
] as const;

export default function SupportScreen() {
  const params = useLocalSearchParams<{ chatId?: string }>();
  const router = useRouter();
  const theme = useKortaTheme();
  const { isAuthenticated } = useAuth();
  const [chatId, setChatId] = useState(params.chatId || "");
  const [text, setText] = useState("");
  const chat = useQuery({ queryKey: ["support-chat", chatId], queryFn: () => getChat(chatId), enabled: Boolean(chatId), refetchInterval: 3000 });
  const startChat = useMutation({ mutationFn: ensureSupportChat, onSuccess: (data) => setChatId(data.chat.id) });
  const send = useMutation({ mutationFn: () => sendMessage(chatId, text), onSuccess: () => { setText(""); void chat.refetch(); } });

  return (
    <KortaScreen>
      <AppHeader title="Поддержка" />
      <Text style={{ ...typography.title, color: theme.text }}>Поддержка</Text>
      <View style={{ gap: 10 }}>
        {categories.map(([label, href]) => (
          <Pressable key={href} onPress={() => router.push(href)} style={({ pressed }) => ({ padding: 14, borderRadius: 8, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.surface, opacity: pressed ? 0.85 : 1 })}>
            <Text style={{ ...typography.label, color: theme.text }}>{label}</Text>
          </Pressable>
        ))}
      </View>
      {!isAuthenticated ? <EmptyState title="Для чата нужен вход" description="FAQ доступен всем, обращение в поддержку создаётся после первого сообщения." /> : null}
      {isAuthenticated && !chatId ? <KortaButton loading={startChat.isPending} onPress={() => startChat.mutate()}>Написать в поддержку</KortaButton> : null}
      {chatId ? (
        <KortaCard>
          <Text style={{ ...typography.h3, color: theme.text }}>Поддержка KORTA</Text>
          {chat.data?.chat?.messages?.slice(-8).map((message) => (
            <View key={message.id} style={{ alignSelf: message.senderId ? "flex-end" : "flex-start", maxWidth: "86%", backgroundColor: message.senderId ? theme.accent : theme.surfaceAlt, borderRadius: 8, padding: 10 }}>
              <Text style={{ ...typography.body, color: message.senderId ? "#fff" : theme.text }}>{message.body}</Text>
            </View>
          ))}
          <KortaInput value={text} onChangeText={setText} placeholder="Сообщение" multiline />
          <KortaButton disabled={!text.trim()} loading={send.isPending} onPress={() => send.mutate()}>Отправить</KortaButton>
        </KortaCard>
      ) : null}
    </KortaScreen>
  );
}
