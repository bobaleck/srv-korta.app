import { Pressable, Text, View } from "react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

export function KortaSegmentedTabs<T extends string>({ value, options, onChange }: { value: T; options: { label: string; value: T }[]; onChange: (value: T) => void }) {
  const theme = useKortaTheme();
  return (
    <View style={{ flexDirection: "row", backgroundColor: theme.surfaceAlt, borderRadius: 8, padding: 4, borderWidth: 1, borderColor: theme.border }}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable key={option.value} onPress={() => onChange(option.value)} style={{ flex: 1, minHeight: 38, borderRadius: 6, alignItems: "center", justifyContent: "center", backgroundColor: active ? theme.accent : "transparent" }}>
            <Text style={{ ...typography.label, color: active ? "#fff" : theme.text }}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
