import { Pressable, Text, View } from "react-native";
import { ChevronDown } from "lucide-react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

export function KortaSelect({ label, value, options, onChange }: { label?: string; value: string; options: string[]; onChange: (value: string) => void }) {
  const theme = useKortaTheme();
  const currentIndex = Math.max(0, options.indexOf(value));
  return (
    <View style={{ gap: 7 }}>
      {label ? <Text style={{ ...typography.label, color: theme.muted }}>{label}</Text> : null}
      <Pressable
        onPress={() => onChange(options[(currentIndex + 1) % options.length])}
        style={{ minHeight: 48, borderRadius: 8, borderWidth: 1, borderColor: theme.border, backgroundColor: theme.surfaceAlt, paddingHorizontal: 14, alignItems: "center", flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ ...typography.body, color: theme.text }}>{value}</Text>
        <ChevronDown size={18} color={theme.muted} />
      </Pressable>
    </View>
  );
}
