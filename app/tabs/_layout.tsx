import { Tabs } from "expo-router";
import { Home, MessageCircle, Shield, Trophy, User, UsersRound } from "lucide-react-native";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function TabsLayout() {
  const theme = useKortaTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.muted,
        tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.border, height: 64 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" }
      }}>
      <Tabs.Screen name="home" options={{ title: "Главная", tabBarIcon: ({ color }) => <Home size={21} color={color} /> }} />
      <Tabs.Screen name="games" options={{ title: "Игры", tabBarIcon: ({ color }) => <Trophy size={21} color={color} /> }} />
      <Tabs.Screen name="clubs" options={{ title: "Клубы", tabBarIcon: ({ color }) => <Shield size={21} color={color} /> }} />
      <Tabs.Screen name="rating" options={{ title: "Рейтинг", tabBarIcon: ({ color }) => <UsersRound size={21} color={color} /> }} />
      <Tabs.Screen name="messages" options={{ title: "Чаты", tabBarIcon: ({ color }) => <MessageCircle size={21} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: "Профиль", tabBarIcon: ({ color }) => <User size={21} color={color} /> }} />
    </Tabs>
  );
}
