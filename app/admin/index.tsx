import { useQuery } from "@tanstack/react-query";
import { Text } from "react-native";
import { getAdminTickets, getOwnerApplications } from "@/src/api/support";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function AdminScreen() {
  const theme = useKortaTheme();
  const tickets = useQuery({ queryKey: ["admin-tickets"], queryFn: getAdminTickets });
  const applications = useQuery({ queryKey: ["admin-owner-apps"], queryFn: getOwnerApplications });
  return (
    <KortaScreen>
      <AppHeader title="Админка" />
      <Text style={{ ...typography.title, color: theme.text }}>Админка</Text>
      <KortaCard>
        <Text style={{ ...typography.h3, color: theme.text }}>Тикеты поддержки</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>{tickets.data?.tickets?.length ?? 0} тикетов</Text>
      </KortaCard>
      <KortaCard>
        <Text style={{ ...typography.h3, color: theme.text }}>Заявки владельцев</Text>
        <Text style={{ ...typography.body, color: theme.muted }}>{applications.data?.applications?.length ?? 0} заявок</Text>
      </KortaCard>
      {tickets.error || applications.error ? <EmptyState title="Нужны права super_admin" description="Admin endpoints сайта требуют super_admin cookie-session." /> : null}
    </KortaScreen>
  );
}
