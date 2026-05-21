import { useRouter } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { CitySearchSelect } from "@/src/components/forms/CitySearchSelect";
import { AppHeader } from "@/src/components/layout/AppHeader";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaInput } from "@/src/components/ui/KortaInput";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { typography } from "@/src/constants/typography";
import { useAuth } from "@/src/hooks/useAuth";
import { useKortaTheme } from "@/src/hooks/useTheme";

export default function RegisterScreen() {
  const theme = useKortaTheme();
  const router = useRouter();
  const { register, isLoading, error } = useAuth();
  const [form, setForm] = useState({ login: "", firstName: "", lastName: "", city: "Воронеж", phone: "", password: "", confirm: "" });
  async function submit() {
    if (form.password !== form.confirm) return;
    await register({ login: form.login, firstName: form.firstName, lastName: form.lastName, city: form.city, phone: form.phone, password: form.password });
    router.replace("/tabs/profile");
  }
  return (
    <KortaScreen>
      <AppHeader title="Регистрация" />
      <KortaCard>
        <Text style={{ ...typography.title, color: theme.text }}>Регистрация</Text>
        <KortaInput label="Логин" value={form.login} onChangeText={(login) => setForm({ ...form, login })} autoCapitalize="none" />
        <KortaInput label="Имя" value={form.firstName} onChangeText={(firstName) => setForm({ ...form, firstName })} />
        <KortaInput label="Фамилия" value={form.lastName} onChangeText={(lastName) => setForm({ ...form, lastName })} />
        <CitySearchSelect value={form.city} onChange={(city) => setForm({ ...form, city })} includeRussia={false} />
        <KortaInput label="Телефон" value={form.phone} onChangeText={(phone) => setForm({ ...form, phone })} keyboardType="phone-pad" />
        <KortaInput label="Пароль" value={form.password} onChangeText={(password) => setForm({ ...form, password })} secureTextEntry />
        <KortaInput label="Повторите пароль" value={form.confirm} onChangeText={(confirm) => setForm({ ...form, confirm })} secureTextEntry error={form.confirm && form.confirm !== form.password ? "Пароли не совпадают" : null} />
        {error ? <Text style={{ ...typography.small, color: theme.danger }}>{error}</Text> : null}
        <KortaButton loading={isLoading} onPress={submit}>Зарегистрироваться</KortaButton>
      </KortaCard>
    </KortaScreen>
  );
}
