import { useColorScheme } from "react-native";
import { darkTheme, lightTheme } from "@/src/constants/colors";
import { useThemeStore } from "@/src/store/themeStore";

export function useKortaTheme() {
  const system = useColorScheme();
  const mode = useThemeStore((state) => state.mode);
  const resolved = mode === "system" ? system || "dark" : mode;
  return resolved === "dark" ? darkTheme : lightTheme;
}
