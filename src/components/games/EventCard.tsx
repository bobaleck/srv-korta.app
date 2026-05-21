import { Image, Pressable, Text, View } from "react-native";
import { CalendarDays, MapPin, Users } from "lucide-react-native";
import { useRouter } from "expo-router";
import { KortaBadge } from "@/src/components/ui/KortaBadge";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";
import { formatRuDate, formatRuTime } from "@/src/utils/formatDate";
import type { KortaEvent } from "@/src/types/event";

const labels: Record<string, string> = { game: "Игра", tournament: "Турнир", training: "Тренировка" };

export function EventCard({ event }: { event: KortaEvent }) {
  const theme = useKortaTheme();
  const router = useRouter();
  return (
    <Pressable onPress={() => router.push(`/games/${event.id}`)}>
      <KortaCard>
        <View style={{ flexDirection: "row", gap: 12 }}>
          {event.club?.coverImageUrl ? <Image source={{ uri: event.club.coverImageUrl }} style={{ width: 74, height: 74, borderRadius: 8 }} /> : <View style={{ width: 74, height: 74, borderRadius: 8, backgroundColor: theme.accentSoft }} />}
          <View style={{ flex: 1, gap: 6 }}>
            <KortaBadge label={labels[event.type] || event.type} tone="accent" />
            <Text style={{ ...typography.h3, color: theme.text }}>{event.title}</Text>
            <Text style={{ ...typography.small, color: theme.muted }}>{event.club?.name || "Клуб уточняется"}</Text>
          </View>
        </View>
        <View style={{ gap: 7 }}>
          <Info icon={<MapPin size={15} color={theme.muted} />} text={event.city} />
          <Info icon={<CalendarDays size={15} color={theme.muted} />} text={`${formatRuDate(event.date)} ${formatRuTime(event.startTime)}`} />
          <Info icon={<Users size={15} color={theme.muted} />} text={`${event.participantsCount ?? event.participants?.length ?? 0}/${event.maxPlayers} участников`} />
        </View>
        <Text style={{ ...typography.label, color: theme.text }}>{event.price ? `${event.price} ₽` : "Цена уточняется"} · {event.levelMin || "D"}-{event.levelMax || "A+"}</Text>
      </KortaCard>
    </Pressable>
  );
}

function Info({ icon, text }: { icon: React.ReactNode; text: string }) {
  const theme = useKortaTheme();
  return <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>{icon}<Text style={{ ...typography.small, color: theme.muted }}>{text}</Text></View>;
}
