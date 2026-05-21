import { Text } from "react-native";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function CreateEvent() {
  const theme = useKortaTheme();
  return (
    <KortaScreen>
      <AppHeader title="Создание" />
      <KortaCard>
        <Text style={{ ...typography.title, color: theme.text }}>Создать событие</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>POST /api/events/create доступен, но для mobile-формы нужен публичный API списка клубов и кортов. Форма оставлена как P1 без риска для production.</Text>
      </KortaCard>
    </KortaScreen>
  );
}
