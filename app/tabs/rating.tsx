import { useQuery } from "@tanstack/react-query";
import { Text, View } from "react-native";
import { useState } from "react";
import { getRating } from "@/src/api/rating";
import { CitySearchSelect } from "@/src/components/forms/CitySearchSelect";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { KortaAvatar } from "@/src/components/ui/KortaAvatar";
import { KortaBadge } from "@/src/components/ui/KortaBadge";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaInput } from "@/src/components/ui/KortaInput";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { KortaSegmentedTabs } from "@/src/components/ui/KortaSegmentedTabs";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { publicLogin } from "@/src/utils/rating";

export default function RatingScreen() {
  const theme = useKortaTheme();
  const [city, setCity] = useState("Россия");
  const [tab, setTab] = useState<"single" | "pair">("single");
  const [search, setSearch] = useState("");
  const { data, isLoading, error } = useQuery({ queryKey: ["rating", city, tab, search], queryFn: () => getRating({ city, tab, search }) });
  return (
    <KortaScreen>
      <AppHeader title="Рейтинг" />
      <Text style={{ ...typography.title, color: theme.text }}>Рейтинг игроков</Text>
      <KortaSegmentedTabs value={tab} onChange={setTab} options={[{ label: "Общий", value: "single" }, { label: "Парный", value: "pair" }]} />
      <CitySearchSelect value={city} onChange={setCity} />
      <KortaInput label="Поиск игрока" value={search} onChangeText={setSearch} placeholder="Фамилия или имя" />
      {isLoading ? <LoadingState /> : error ? <EmptyState title="Нужен публичный API рейтинга" description="Клиент ожидает /api/rating. Телефоны и phone-like login в UI не показываются." /> : data?.users?.length ? data.users.map((user, index) => (
        <KortaCard key={user.id}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Text style={{ ...typography.h3, color: theme.accent, width: 38 }}>#{index + 1}</Text>
            <KortaAvatar name={`${user.firstName} ${user.lastName}`} url={user.avatarUrl} />
            <View style={{ flex: 1 }}>
              <Text style={{ ...typography.label, color: theme.text }}>{user.lastName} {user.firstName}</Text>
              <Text style={{ ...typography.small, color: theme.muted }}>{publicLogin(user.login, user.city)}</Text>
            </View>
            <View style={{ alignItems: "flex-end", gap: 4 }}>
              <Text style={{ ...typography.h3, color: theme.text }}>{user.rating ?? 1000}</Text>
              <Text style={{ ...typography.small, color: theme.muted }}>{user.level || "D"}</Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}>
            {user.ratingVerified ? <KortaBadge label="Проверен" tone="success" /> : null}
            {user.roles?.includes("coach") ? <KortaBadge label="Тренер" tone="accent" /> : null}
          </View>
        </KortaCard>
      )) : <EmptyState title="Рейтинг пуст" description="После завершённых игр здесь появятся игроки." />}
    </KortaScreen>
  );
}
