import { ReactNode } from "react";
import { Pressable, Text } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

export function QuickActionCard({ title, subtitle, icon, onPress }: { title: string; subtitle: string; icon: ReactNode; onPress: () => void }) {
  const theme = useKortaTheme();
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ flex: 1, minWidth: "47%", borderRadius: 8, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.surface, padding: 14, gap: 10, opacity: pressed ? 0.82 : 1 })}>
      {icon}
      <Text style={{ ...typography.h3, color: theme.text }}>{title}</Text>
      <Text style={{ ...typography.small, color: theme.muted }}>{subtitle}</Text>
    </Pressable>
  );
}
