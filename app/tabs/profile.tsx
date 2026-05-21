import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { KortaAvatar } from "@/src/components/ui/KortaAvatar";
import { KortaBadge } from "@/src/components/ui/KortaBadge";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { typography } from "@/src/constants/typography";
import { useAuth } from "@/src/hooks/useAuth";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function ProfileScreen() {
  const theme = useKortaTheme();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const roles = user?.roles || [];
  return (
    <KortaScreen>
      <AppHeader title="Профиль" />
      <Text style={{ ...typography.title, color: theme.text }}>Профиль</Text>
      {!isAuthenticated || !user ? (
        <KortaCard>
          <Text style={{ ...typography.h3, color: theme.text }}>Войдите в KORTA</Text>
          <Text style={{ ...typography.body, color: theme.muted }}>После входа появятся рейтинг, игры, сообщения и настройки профиля.</Text>
          <KortaButton onPress={() => router.push("/auth/login")}>Войти</KortaButton>
          <KortaButton variant="secondary" onPress={() => router.push("/auth/register")}>Зарегистрироваться</KortaButton>
        </KortaCard>
      ) : (
        <>
          <KortaCard>
            <View style={{ flexDirection: "row", gap: 14, alignItems: "center" }}>
              <KortaAvatar name={`${user.firstName} ${user.lastName}`} url={user.avatarUrl} size={64} />
              <View style={{ flex: 1 }}>
                <Text style={{ ...typography.h2, color: theme.text }}>{user.lastName} {user.firstName}</Text>
                <Text style={{ ...typography.body, color: theme.muted }}>{user.city}</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
              <KortaBadge label={`${user.rating ?? 1000} · ${user.level || "D"}`} tone="accent" />
              {user.ratingVerified ? <KortaBadge label="Рейтинг проверен" tone="success" /> : null}
              {roles.includes("coach") ? <KortaBadge label="Тренер" /> : null}
            </View>
          </KortaCard>
          <KortaCard>
            <KortaButton variant="secondary" onPress={() => router.push("/support")}>Поддержка</KortaButton>
            {user.hasClubStaff || roles.includes("club_owner") || roles.includes("super_admin") ? <KortaButton variant="secondary" onPress={() => router.push("/club-management")}>Управление клубом</KortaButton> : null}
            {roles.includes("admin") || roles.includes("super_admin") ? <KortaButton variant="secondary" onPress={() => router.push("/admin")}>Админка</KortaButton> : null}
            <KortaButton variant="secondary" onPress={() => void logout()}>Выйти</KortaButton>
          </KortaCard>
        </>
      )}
    </KortaScreen>
  );
}
