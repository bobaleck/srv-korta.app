import { Text, View } from "react-native";
import { KortaSelect } from "@/src/components/ui/KortaSelect";
import { ratingLevels } from "@/src/constants/rating";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

export function RatingRangeSelector({ min, max, onChange }: { min: number; max: number; onChange: (min: number, max: number) => void }) {
  const theme = useKortaTheme();
  const labels = ratingLevels.map((item) => `${item.label} (${item.value})`);
  const valueByLabel = (label: string) => Number(label.match(/\((\d+)\)/)?.[1] || 1000);
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ ...typography.label, color: theme.muted }}>Уровень</Text>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flex: 1 }}>
          <KortaSelect value={labels.find((label) => label.includes(`(${min})`)) || labels[0]} options={labels} onChange={(label) => onChange(valueByLabel(label), max)} />
        </View>
        <View style={{ flex: 1 }}>
          <KortaSelect value={labels.find((label) => label.includes(`(${max})`)) || labels[labels.length - 1]} options={labels} onChange={(label) => onChange(min, valueByLabel(label))} />
        </View>
      </View>
    </View>
  );
}
