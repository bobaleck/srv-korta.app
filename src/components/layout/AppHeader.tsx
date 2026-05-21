import { Image, Pressable, Text, View } from "react-native";
import { Moon, Sun } from "lucide-react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";
import { useThemeStore } from "@/src/store/themeStore";
import { typography } from "@/src/constants/typography";

export function AppHeader({ title }: { title?: string }) {
  const theme = useKortaTheme();
  const toggle = useThemeStore((state) => state.toggle);
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 42 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1 }}>
        <Image source={theme.mode === "dark" ? require("@/assets/images/brand/korta_header_logo_dark.png") : require("@/assets/images/brand/korta_header_logo_light.png")} resizeMode="contain" style={{ width: 116, height: 32 }} />
        {title ? <Text numberOfLines={1} style={{ ...typography.label, color: theme.muted, flex: 1 }}>{title}</Text> : null}
      </View>
      <Pressable onPress={toggle} style={{ width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center", backgroundColor: theme.surfaceAlt, borderWidth: 1, borderColor: theme.border }}>
        {theme.mode === "dark" ? <Sun size={18} color={theme.text} /> : <Moon size={18} color={theme.text} />}
      </Pressable>
    </View>
  );
}
