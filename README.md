# KORTA Mobile

Android-приложение KORTA на Expo + React Native + TypeScript. Проект живёт отдельно от production-сайта и работает с backend сайта через HTTP API.

## Стек

- Expo SDK 54
- React Native 0.81
- Expo Router
- TypeScript
- TanStack Query
- Zustand
- Expo SecureStore
- lucide-react-native

## Настройка

```bash
cd /srv/korta-app
npm install
cp .env.example .env
```

В `.env` укажите production backend:

```bash
EXPO_PUBLIC_API_BASE_URL=https://your-korta-domain.ru
```

Значение не хардкодится в коде. Cookie-сессия сайта `korta_session` сохраняется в SecureStore и отправляется в `Cookie` header.
Для теста в BlueStacks на той же локальной сети можно использовать доступный LAN URL, например `http://192.168.12.28`.

## Запуск

```bash
npx expo start
npm run android
npm run web
```

На сервере Android emulator обычно отсутствует. Для проверки на устройстве используйте Expo Go или локальный Android emulator.

## Сборка Android

```bash
npx eas login
npx eas build:configure
npx eas build -p android --profile preview
npx eas build -p android --profile production
```

`preview` собирает APK, `production` собирает AAB. Cloud build EAS не запускается автоматически.

## Установка APK в BlueStacks

1. Соберите APK:

```bash
eas build -p android --profile preview
```

2. Скачайте artifact в `builds/korta-preview.apk`.
3. Откройте BlueStacks и установите APK через кнопку Install APK или перетащите файл в окно BlueStacks.
4. Убедитесь, что `EXPO_PUBLIC_API_BASE_URL` указывает на адрес сайта, доступный из BlueStacks.

## Реализованные разделы

- Главная с KORTA hero, поиском и быстрыми карточками.
- Login/register/logout через существующие `/api/auth/*`.
- Bottom tabs: Главная, Игры, Клубы, Рейтинг, Сообщения, Профиль.
- Игры: фильтры, карточки, переход в детали, create placeholder.
- Клубы: фильтры, карточки, детали placeholder.
- Рейтинг: общий/парный tabs, город, поиск, скрытие phone-like login.
- Сообщения: мои/игры/общие чаты, polling 3 секунды, переход в поддержку.
- Поддержка: FAQ categories, support chat, заявка владельца клуба.
- Профиль: роли, badges, ссылки на club-management/admin.
- Club management/admin базовые экраны под существующие API.

## Ограничения текущего backend

Сайт сейчас отдаёт часть публичных разделов как server-rendered pages без JSON endpoints. Mobile-клиент готов к этим endpoints, но для полноценного production UX нужны:

- `GET /api/events`
- `GET /api/events/:id`
- `GET /api/clubs`
- `GET /api/clubs/:id`
- `GET /api/rating`
- `GET /api/players/:id`
- `GET /api/home/stats`
- `GET /api/club-management/clubs`

Подробности: [docs/API_INVENTORY.md](docs/API_INVENTORY.md).

## Проверки

```bash
npx tsc --noEmit
npm run lint
npx expo-doctor
```

## Безопасность

- Пароль не хранится.
- Session cookie хранится в SecureStore.
- `.env` не должен коммититься.
- Production-сайт и БД не меняются из этого проекта.
- Не коммитьте `.env`, токены, APK/AAB, keystore/JKS и `credentials.json`.
