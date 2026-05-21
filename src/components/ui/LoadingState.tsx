import { ActivityIndicator, Text, View } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

export function LoadingState({ label = "Загрузка" }: { label?: string }) {
  const theme = useKortaTheme();
  return (
    <View style={{ paddingVertical: 32, alignItems: "center", gap: 10 }}>
      <ActivityIndicator color={theme.accent} />
      <Text style={{ ...typography.body, color: theme.muted }}>{label}</Text>
    </View>
  );
}
