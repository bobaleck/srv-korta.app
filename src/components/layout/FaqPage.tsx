import { useState } from "react";
import { Text } from "react-native";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createOwnerApplication, getMyOwnerApplication } from "@/src/api/support";
import { AppHeader } from "./AppHeader";
import { KortaButton } from "@/src/components/ui/KortaButton";
import { KortaCard } from "@/src/components/ui/KortaCard";
import { KortaInput } from "@/src/components/ui/KortaInput";
import { KortaScreen } from "@/src/components/ui/KortaScreen";
import { typography } from "@/src/constants/typography";
import { useKortaTheme } from "@/src/hooks/useTheme";

export function FaqPage({ title, items, showOwnerApplication = false }: { title: string; items: string[]; showOwnerApplication?: boolean }) {
  const theme = useKortaTheme();
  const [clubName, setClubName] = useState("");
  const [message, setMessage] = useState("");
  const application = useQuery({ queryKey: ["owner-application"], queryFn: getMyOwnerApplication, enabled: showOwnerApplication });
  const create = useMutation({ mutationFn: () => createOwnerApplication({ clubName, message }) });
  return (
    <KortaScreen>
      <AppHeader title={title} />
      <Text style={{ ...typography.title, color: theme.text }}>{title}</Text>
      {items.map((item) => (
        <KortaCard key={item}>
          <Text style={{ ...typography.h3, color: theme.text }}>{item}</Text>
          <Text style={{ ...typography.body, color: theme.muted }}>Раздел подготовлен для мобильного клиента. Подробные тексты можно синхронизировать с FAQ сайта отдельным JSON endpoint.</Text>
        </KortaCard>
      ))}
      {showOwnerApplication ? (
        <KortaCard>
          <Text style={{ ...typography.h3, color: theme.text }}>Заявка владельца клуба</Text>
          <Text style={{ ...typography.body, color: theme.muted }}>Статус: {application.data?.application ? "заявка найдена" : "нет активной заявки"}</Text>
          <KortaInput label="Название клуба" value={clubName} onChangeText={setClubName} />
          <KortaInput label="Комментарий" value={message} onChangeText={setMessage} multiline />
          <KortaButton loading={create.isPending} onPress={() => create.mutate()}>Отправить заявку</KortaButton>
        </KortaCard>
      ) : null}
    </KortaScreen>
  );
}
