import { ImageBackground, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { CalendarDays, MessageCircle, Shield, Trophy, UsersRound } from "lucide-react-native";
import { useState } from "react";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { QuickActionCard } from "@/src/components/cards/QuickActionCard";
import { CitySearchSelect } from "@/src/components/forms/CitySearchSelect";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaDatePicker } from "@/src/components/ui/KortaDatePicker";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { KortaSegmentedTabs } from "@/src/components/ui/KortaSegmentedTabs";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function HomeScreen() {
  const theme = useKortaTheme();
  const router = useRouter();
  const [city, setCity] = useState("Воронеж");
  const [date, setDate] = useState("");
  const [type, setType] = useState<"game" | "tournament" | "training">("game");

  return (
    <KortaScreen>
      <AppHeader />
      <ImageBackground source={theme.mode === "dark" ? require("@/assets/images/home/home_hero_visual_dark_v3.png") : require("@/assets/images/home/home_hero_visual_light_v3.png")} imageStyle={{ borderRadius: 8 }} style={{ minHeight: 250, justifyContent: "flex-end" }}>
        <View style={{ padding: 18, gap: 12, backgroundColor: theme.mode === "dark" ? "rgba(0,1,9,0.68)" : "rgba(247,244,239,0.70)", borderRadius: 8 }}>
          <Text style={{ ...typography.title, color: theme.text }}>Найди корт. Собери игру. Побеждай.</Text>
          <Text style={{ ...typography.body, color: theme.muted }}>Мобильный клиент KORTA для игр, клубов, рейтинга и сообщений.</Text>
        </View>
      </ImageBackground>
      <KortaCard>
        <CitySearchSelect value={city} onChange={setCity} includeRussia={false} />
        <KortaDatePicker value={date} onChange={setDate} />
        <KortaSegmentedTabs value={type} onChange={setType} options={[{ label: "Игры", value: "game" }, { label: "Турниры", value: "tournament" }, { label: "Тренировки", value: "training" }]} />
        <KortaButton onPress={() => router.push({ pathname: "/tabs/games", params: { city, date, types: type } })}>Найти</KortaButton>
      </KortaCard>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
        <QuickActionCard title="Игры" subtitle="Матчи и турниры" icon={<Trophy color={theme.accent} />} onPress={() => router.push("/tabs/games")} />
        <QuickActionCard title="Клубы" subtitle="Корты рядом" icon={<Shield color={theme.accent} />} onPress={() => router.push("/tabs/clubs")} />
        <QuickActionCard title="Рейтинг" subtitle="Игроки и уровни" icon={<UsersRound color={theme.accent} />} onPress={() => router.push("/tabs/rating")} />
        <QuickActionCard title="Сообщения" subtitle="Чаты и поддержка" icon={<MessageCircle color={theme.accent} />} onPress={() => router.push("/tabs/messages")} />
      </View>
      <KortaCard>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <CalendarDays color={theme.accent} />
          <Text style={{ ...typography.body, color: theme.muted, flex: 1 }}>Статистика появится после добавления публичного `/api/home/stats` на backend. Фейковые числа не показываются.</Text>
        </View>
      </KortaCard>
    </KortaScreen>
  );
}
