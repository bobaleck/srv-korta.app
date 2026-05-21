import { Image, Pressable, Text, View } from "react-native";
import { MapPin, Shield } from "lucide-react-native";
import { useRouter } from "expo-router";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";
import type { Club } from "@/src/types/club";

export function ClubCard({ club }: { club: Club }) {
  const theme = useKortaTheme();
  const router = useRouter();
  return (
    <Pressable onPress={() => router.push(`/clubs/${club.id}`)}>
      <KortaCard>
        {club.coverImageUrl || club.photoUrl ? <Image source={{ uri: club.coverImageUrl || club.photoUrl || "" }} style={{ height: 120, borderRadius: 8 }} /> : <View style={{ height: 120, borderRadius: 8, backgroundColor: theme.surfaceAlt, alignItems: "center", justifyContent: "center" }}><Shield size={34} color={theme.accent} /></View>}
        <Text style={{ ...typography.h3, color: theme.text }}>{club.name}</Text>
        <View style={{ flexDirection: "row", gap: 6, alignItems: "center" }}>
          <MapPin size={15} color={theme.muted} />
          <Text style={{ ...typography.small, color: theme.muted, flex: 1 }}>{club.city}, {club.address}</Text>
        </View>
        <Text style={{ ...typography.label, color: theme.text }}>{club.courtsCount ?? 0} кортов · {club.rating ? club.rating.toFixed(1) : "нет оценок"}</Text>
      </KortaCard>
    </Pressable>
  );
}
