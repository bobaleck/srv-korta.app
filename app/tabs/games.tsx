import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Text, View } from "react-native";
import { useState } from "react";
import { getEvents } from "@/src/api/games";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { CitySearchSelect } from "@/src/components/forms/CitySearchSelect";
import { RatingRangeSelector } from "@/src/components/forms/RatingRangeSelector";
import { EventCard } from "@/src/components/games/EventCard";
import { EmptyState } from "@/src/components/ui/EmptyState";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaDatePicker } from "@/src/components/ui/KortaDatePicker";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { KortaSegmentedTabs } from "@/src/components/ui/KortaSegmentedTabs";
import { LoadingState } from "@/src/components/ui/LoadingState";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function GamesScreen() {
  const params = useLocalSearchParams<{ city?: string; date?: string; types?: string }>();
  const router = useRouter();
  const theme = useKortaTheme();
  const [city, setCity] = useState(params.city || "Воронеж");
  const [date, setDate] = useState(params.date || "");
  const [type, setType] = useState<"game" | "tournament" | "training">((params.types as any) || "game");
  const [range, setRange] = useState({ min: 1000, max: 6000 });
  const { data, isLoading, error, refetch } = useQuery({ queryKey: ["events", city, date, type, range], queryFn: () => getEvents({ city, date, types: [type], ratingMin: range.min, ratingMax: range.max }) });

  return (
    <KortaScreen>
      <AppHeader title="Игры" />
      <View style={{ gap: 10 }}>
        <Text style={{ ...typography.title, color: theme.text }}>Игры</Text>
        <CitySearchSelect value={city} onChange={setCity} includeRussia={false} />
        <KortaDatePicker value={date} onChange={setDate} />
        <KortaSegmentedTabs value={type} onChange={setType} options={[{ label: "Игры", value: "game" }, { label: "Турниры", value: "tournament" }, { label: "Тренировки", value: "training" }]} />
        <RatingRangeSelector min={range.min} max={range.max} onChange={(min, max) => setRange({ min, max })} />
        <KortaButton onPress={() => router.push("/games/create")}>Создать событие</KortaButton>
      </View>
      {isLoading ? <LoadingState label="Загружаем события" /> : error ? <EmptyState title="Нужен публичный API событий" description="На сайте список игр сейчас формируется серверной страницей. Клиент ожидает /api/events для mobile." /> : data?.events?.length ? data.events.map((event) => <EventCard key={event.id} event={event} />) : <EmptyState title="Событий не найдено" description="Попробуйте другой город, дату или тип события." />}
      {error ? <KortaButton variant="secondary" onPress={() => refetch()}>Повторить</KortaButton> : null}
    </KortaScreen>
  );
}
