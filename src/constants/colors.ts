export const brandColors = {
  black: "#000109",
  cardDark: "#0B1118",
  cardDarkAlt: "#101923",
  accent: "#9F173F",
  accentHover: "#B51D4C",
  accentDeep: "#7C1232",
  textDark: "#F8FAFC",
  mutedDark: "#A7B3C3",
  lightBg: "#F7F4EF",
  lightCard: "#FFFFFF",
  lightText: "#101923"
};

export const lightTheme = {
  mode: "light" as const,
  background: brandColors.lightBg,
  surface: brandColors.lightCard,
  surfaceAlt: "#EFEAE3",
  text: brandColors.lightText,
  muted: "#667085",
  border: "#E2DCD3",
  accent: brandColors.accent,
  accentHover: brandColors.accentHover,
  accentSoft: "#F4DCE5",
  danger: "#B42318",
  success: "#138A5B",
  shadow: "rgba(16, 25, 35, 0.14)"
};

export const darkTheme = {
  mode: "dark" as const,
  background: brandColors.black,
  surface: brandColors.cardDark,
  surfaceAlt: brandColors.cardDarkAlt,
  text: brandColors.textDark,
  muted: brandColors.mutedDark,
  border: "rgba(167, 179, 195, 0.18)",
  accent: brandColors.accent,
  accentHover: brandColors.accentHover,
  accentSoft: "rgba(159, 23, 63, 0.24)",
  danger: "#F97066",
  success: "#32D583",
  shadow: "rgba(0, 0, 0, 0.32)"
};

export type KortaTheme = typeof lightTheme;
