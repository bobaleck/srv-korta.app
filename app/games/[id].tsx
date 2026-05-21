import { useLocalSearchParams, useRouter } from "expo-router";
import { Text } from "react-native";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function EventDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useKortaTheme();
  return (
    <KortaScreen>
      <AppHeader title="Событие" />
      <KortaCard>
        <Text style={{ ...typography.title, color: theme.text }}>Детали события</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>ID: {id}</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>Для полноценной карточки нужен публичный GET /api/events/:id. Join/leave endpoints уже есть на сайте.</Text>
        <KortaButton onPress={() => router.push({ pathname: "/tabs/messages" })}>Открыть чаты</KortaButton>
      </KortaCard>
    </KortaScreen>
  );
}
