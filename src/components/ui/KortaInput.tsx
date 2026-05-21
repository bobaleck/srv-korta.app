import { Text, TextInput, TextInputProps, View } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

type Props = TextInputProps & {
  label?: string;
  error?: string | null;
};

export function KortaInput({ label, error, style, ...props }: Props) {
  const theme = useKortaTheme();
  return (
    <View style={{ gap: 7 }}>
      {label ? <Text style={{ ...typography.label, color: theme.muted }}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={theme.muted}
        style={[
          {
            minHeight: 48,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: error ? theme.danger : theme.border,
            paddingHorizontal: 14,
            color: theme.text,
            backgroundColor: theme.surfaceAlt,
            ...typography.body
          },
          style
        ]}
        {...props}
      />
      {error ? <Text style={{ ...typography.small, color: theme.danger }}>{error}</Text> : null}
    </View>
  );
}
