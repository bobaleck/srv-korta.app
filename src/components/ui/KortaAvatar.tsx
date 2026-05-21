import { Image, Text, View } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";

export function KortaAvatar({ name, url, size = 44 }: { name: string; url?: string | null; size?: number }) {
  const theme = useKortaTheme();
  if (url) return <Image source={{ uri: url }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: theme.accentSoft, alignItems: "center", justifyContent: "center" }}>
      <Text style={{ color: theme.accent, fontWeight: "700", fontSize: Math.round(size * 0.42) }}>{name.trim().slice(0, 1) || "K"}</Text>
    </View>
  );
}
