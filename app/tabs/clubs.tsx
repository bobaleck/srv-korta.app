import { useQuery } from "@tanstack/react-query";
import { Text } from "react-native";
import { useState } from "react";
import { getClubs } from "@/src/api/clubs";
import { ClubCard } from "@/src/components/clubs/ClubCard";
import { CitySearchSelect } from "@/src/components/forms/CitySearchSelect";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { KortaInput } from "@/src/components/ui/KortaInput";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function ClubsScreen() {
  const theme = useKortaTheme();
  const [city, setCity] = useState("Россия");
  const [search, setSearch] = useState("");
  const { data, isLoading, error } = useQuery({ queryKey: ["clubs", city, search], queryFn: () => getClubs({ city, search }) });
  return (
    <KortaScreen>
      <AppHeader title="Клубы" />
      <Text style={{ ...typography.title, color: theme.text }}>Клубы</Text>
      <CitySearchSelect value={city} onChange={setCity} />
      <KortaInput label="Поиск клуба" value={search} onChangeText={setSearch} placeholder="Название клуба" />
      {isLoading ? <LoadingState label="Загружаем клубы" /> : error ? <EmptyState title="Нужен публичный API клубов" description="Клиент ожидает /api/clubs и /api/clubs/:id. Сейчас публичная страница клубов рендерится на сервере." /> : data?.clubs?.length ? data.clubs.map((club) => <ClubCard key={club.id} club={club} />) : <EmptyState title="Клубы не найдены" description="Измените город или строку поиска." />}
    </KortaScreen>
  );
}
