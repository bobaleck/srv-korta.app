import { ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";

export function KortaCard({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const theme = useKortaTheme();
  return <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border, shadowColor: theme.shadow }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    gap: 12,
    shadowOpacity: 1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2
  }
});
