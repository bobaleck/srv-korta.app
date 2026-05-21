import { Text, View } from "react-native";
import { KortaCard } from "./KortaCard";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { typography } from "@/src/constants/typography";

export function EmptyState({ title, description }: { title: string; description?: string }) {
  const theme = useKortaTheme();
  return (
    <KortaCard>
      <View style={{ gap: 6 }}>
        <Text style={{ ...typography.h3, color: theme.text }}>{title}</Text>
        {description ? <Text style={{ ...typography.body, color: theme.muted }}>{description}</Text> : null}
      </View>
    </KortaCard>
  );
}
