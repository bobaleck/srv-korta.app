import { ReactNode } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

type Props = {
  children: ReactNode;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
};

export function KortaButton({ children, onPress, variant = "primary", disabled, loading, style }: Props) {
  const theme = useKortaTheme();
  const isPrimary = variant === "primary";
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: isPrimary ? theme.accent : variant === "secondary" ? theme.surfaceAlt : "transparent",
          borderColor: isPrimary ? theme.accent : theme.border,
          opacity: disabled ? 0.5 : pressed ? 0.82 : 1
        },
        style
      ]}>
      {loading ? <ActivityIndicator color={isPrimary ? "#fff" : theme.text} /> : <Text style={[styles.text, { color: isPrimary ? "#fff" : theme.text }]}>{children}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 48, borderRadius: 8, borderWidth: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 16 },
  text: { ...typography.button }
});
