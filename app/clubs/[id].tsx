import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function ClubDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useKortaTheme();
  return (
    <KortaScreen>
      <AppHeader title="Клуб" />
      <KortaCard>
        <Text style={{ ...typography.title, color: theme.text }}>Страница клуба</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>ID: {id}</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>Для mobile нужен публичный GET /api/clubs/:id. Сейчас на сайте публичная карточка клуба рендерится серверной страницей.</Text>
      </KortaCard>
    </KortaScreen>
  );
}
