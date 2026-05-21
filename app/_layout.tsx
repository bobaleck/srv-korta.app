import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useEffect, useMemo } from "react";
import "react-native-reanimated";
import { useAuthStore } from "@/src/store/authStore";

export default function RootLayout() {
  const queryClient = useMemo(() => new QueryClient(), []);
  const refreshMe = useAuthStore((state) => state.refreshMe);

  useEffect(() => {
    void refreshMe();
  }, [refreshMe]);

  return (
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="tabs" />
        <Stack.Screen name="auth/login" />
        <Stack.Screen name="auth/register" />
        <Stack.Screen name="games/[id]" />
        <Stack.Screen name="games/create" />
        <Stack.Screen name="clubs/[id]" />
        <Stack.Screen name="players/[id]" />
        <Stack.Screen name="support/index" />
        <Stack.Screen name="support/players" />
        <Stack.Screen name="support/clubs" />
        <Stack.Screen name="support/coaches" />
        <Stack.Screen name="support/rating" />
        <Stack.Screen name="support/messages" />
        <Stack.Screen name="support/account" />
        <Stack.Screen name="club-management/index" />
        <Stack.Screen name="admin/index" />
      </Stack>
    </QueryClientProvider>
  );
}
