import { Text, View } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

export function KortaBadge({ label, tone = "default" }: { label: string; tone?: "default" | "accent" | "success" }) {
  const theme = useKortaTheme();
  const color = tone === "success" ? theme.success : tone === "accent" ? theme.accent : theme.muted;
  return (
    <View style={{ alignSelf: "flex-start", borderRadius: 999, borderWidth: 1, borderColor: color, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: theme.accentSoft }}>
      <Text style={{ ...typography.small, color, fontWeight: "600" }}>{label}</Text>
    </View>
  );
}
