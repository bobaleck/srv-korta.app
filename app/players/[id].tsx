import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function PlayerDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useKortaTheme();
  return (
    <KortaScreen>
      <AppHeader title="Игрок" />
      <KortaCard>
        <Text style={{ ...typography.title, color: theme.text }}>Профиль игрока</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>ID: {id}</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>Телефон публично не показывается. Для данных нужен GET /api/players/:id.</Text>
      </KortaCard>
    </KortaScreen>
  );
}
