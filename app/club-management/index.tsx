import { Text } from "react-native";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function ClubManagement() {
  const theme = useKortaTheme();
  return (
    <KortaScreen>
      <AppHeader title="Управление клубом" />
      <KortaCard>
        <Text style={{ ...typography.title, color: theme.text }}>Управление клубом</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>Backend уже содержит endpoints club-management для клубов, кортов, staff и bookings. Для mobile нужен GET списка доступных клубов владельца.</Text>
      </KortaCard>
    </KortaScreen>
  );
}
