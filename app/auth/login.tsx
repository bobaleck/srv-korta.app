import { useRouter } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaInput } from "@/src/components/ui/KortaInput";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { typography } from "@/src/constants/typography";
import { useAuth } from "@/src/hooks/useAuth";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function LoginScreen() {
  const theme = useKortaTheme();
  const router = useRouter();
  const { login: signIn, isLoading, error } = useAuth();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  async function submit() {
    await signIn(login, password);
    router.replace("/tabs/profile");
  }
  return (
    <KortaScreen>
      <AppHeader title="Вход" />
      <KortaCard>
        <Text style={{ ...typography.title, color: theme.text }}>Войти</Text>
        <KortaInput label="Логин или телефон" value={login} onChangeText={setLogin} autoCapitalize="none" />
        <KortaInput label="Пароль" value={password} onChangeText={setPassword} secureTextEntry />
        {error ? <Text style={{ ...typography.small, color: theme.danger }}>{error}</Text> : null}
        <KortaButton loading={isLoading} onPress={submit}>Войти</KortaButton>
        <KortaButton variant="secondary" onPress={() => router.push("/auth/register")}>Регистрация</KortaButton>
      </KortaCard>
    </KortaScreen>
  );
}
