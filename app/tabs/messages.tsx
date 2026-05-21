import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { getChats } from "@/src/api/messages";
import { ChatListItem } from "@/src/components/messages/ChatListItem";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaInput } from "@/src/components/ui/KortaInput";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { KortaSegmentedTabs } from "@/src/components/ui/KortaSegmentedTabs";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { typography } from "@/src/constants/typography";
import { useAuth } from "@/src/hooks/useAuth";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function MessagesScreen() {
  const theme = useKortaTheme();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const [tab, setTab] = useState<"my" | "games" | "general">("my");
  const [search, setSearch] = useState("");
  const { data, isLoading, error } = useQuery({ queryKey: ["chats", tab, search], queryFn: () => getChats(tab, search), enabled: isAuthenticated, refetchInterval: 3000 });

  return (
    <KortaScreen>
      <AppHeader title="Сообщения" />
      <Text style={{ ...typography.title, color: theme.text }}>Сообщения</Text>
      {!isAuthenticated ? (
        <EmptyState title="Войдите, чтобы открыть сообщения" description="Личные диалоги, чаты игр, клубов и поддержка доступны после авторизации." />
      ) : (
        <>
          <KortaSegmentedTabs value={tab} onChange={setTab} options={[{ label: "Мои", value: "my" }, { label: "Игры", value: "games" }, { label: "Общие", value: "general" }]} />
          <KortaInput label="Поиск" value={search} onChangeText={setSearch} placeholder="Чат или сообщение" />
          {isLoading ? <LoadingState label="Загружаем чаты" /> : error ? <EmptyState title="Чаты временно недоступны" description="Проверьте API URL и авторизацию." /> : data?.chats?.length ? data.chats.map((chat) => <ChatListItem key={chat.id} chat={chat} onPress={() => router.push(`/support?chatId=${chat.id}`)} />) : <EmptyState title="Чатов пока нет" description="Откройте поддержку или вступите в игру." />}
        </>
      )}
      <KortaButton variant={isAuthenticated ? "primary" : "secondary"} onPress={() => (isAuthenticated ? router.push("/support") : router.push("/auth/login"))}>{isAuthenticated ? "Написать в поддержку" : "Войти"}</KortaButton>
    </KortaScreen>
  );
}
