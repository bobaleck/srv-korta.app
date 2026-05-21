# KORTA API Inventory

Источник: read-only анализ `/srv/korta-site/app/api`, `/srv/korta-site/lib/*`, `/srv/korta-site/prisma/schema.prisma`.

## Auth

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | usable | Body: `login` or `phone`, `password`. Sets httpOnly cookie `korta_session`. |
| POST | `/api/auth/register` | usable | Body: `login`, `firstName`, `lastName`, `city`, `phone`, `password`. Sets cookie. |
| GET | `/api/auth/me` | usable | Returns `{ user }` or `{ user: null }`. |
| POST | `/api/auth/logout` | usable | Clears cookie. |

Mobile client stores the `korta_session=...` cookie in SecureStore and sends it as `Cookie`.

## Profile

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| GET | `/api/profile` | usable | Requires auth. |
| PATCH | `/api/profile` | usable | Requires auth. |
| POST | `/api/profile/avatar` | usable with multipart work | Requires auth and multipart implementation. |
| POST | `/api/profile/password` | usable | Requires auth. |

## Games / Events

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| POST | `/api/events/create` | usable after club/court options API | Existing create endpoint. |
| POST | `/api/events/:id/join` | usable | Requires auth. |
| POST | `/api/events/:id/leave` | usable | Requires auth. |
| PATCH | `/api/events/:id/update` | usable | Creator/admin rights. |
| GET/POST | `/api/events/:id/invite` | usable | Invite flow. |
| POST | `/api/events/:id/complete` | usable | Game completion. |
| POST | `/api/events/:id/finish-training` | usable | Training completion. |
| GET | `/api/events` | missing | Needed for mobile games list. Site page uses server function `getGameEvents`. |
| GET | `/api/events/:id` | missing | Needed for event details. |
| GET | `/api/events/options/clubs` | missing | Needed for create event club/court selects. Site has server function `getGameClubOptions`. |

Admin-only events exist at `/api/admin/events`.

## Clubs

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| GET | `/api/clubs/:id/photos` | usable | Public. |
| POST | `/api/clubs/:id/photos` | usable | Requires media permission. |
| POST | `/api/clubs/:id/cover` | usable | Requires media permission. |
| GET/POST | `/api/clubs/:id/reviews` | usable | Public GET, auth POST. |
| POST/PATCH | `/api/clubs/:id/reviews/:reviewId/reply` | usable | Staff/admin rights. |
| GET | `/api/clubs` | missing | Needed for mobile clubs list. Site page queries DB directly. |
| GET | `/api/clubs/:id` | missing | Needed for mobile club details. Site page queries DB directly. |

Admin-only clubs exist at `/api/admin/clubs`.

## Rating / Players

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| GET | `/api/users/search` | usable | Search users for invites/direct chats. |
| PATCH | `/api/players/:id/verify-rating` | usable | Requires privileged role. |
| GET | `/api/rating` | missing | Needed for mobile rating list. Site page queries DB directly. |
| GET | `/api/players/:id` | missing | Needed for public player profile. |

Phone and phone-like login values must be hidden in mobile public UI.

## Messages / Chats

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| GET | `/api/chats?tab=my|games|general&search=` | usable | Requires auth. |
| GET | `/api/chats/:chatId` | usable | Requires access. |
| POST | `/api/chats/:chatId/messages` | usable | Body: `text`, optional `attachedEventId`, `channelId`. |
| DELETE | `/api/messages/:messageId` | usable | Delete own message/admin. |
| POST | `/api/chats/support` | usable | Ensures support chat. Ticket creation still depends on backend behavior. |
| POST | `/api/chats/direct` | usable | Body: target user id. |
| POST | `/api/chats/event` | usable | Body: event id. |
| POST | `/api/chats/club` | usable | Body: club id. |
| POST | `/api/chats/:chatId/read` | usable | Mark read. |
| POST | `/api/chats/:chatId/join` | usable | Join general/club chat when allowed. |
| POST | `/api/chats/:chatId/leave` | usable | Leave chat. |
| POST | `/api/chats/:chatId/archive` | usable | Hide/archive chat. |
| GET/POST/PATCH/DELETE | `/api/chats/:chatId/channels*` | usable | Club chat sections. |
| GET | `/api/chats/unread-count` | usable | Badge count. |

Mobile polling interval: 3 seconds for active chat/list.

## Support / Owner Applications

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| GET | `/api/club-owner-applications/my` | usable | Requires auth. |
| POST | `/api/club-owner-applications` | usable | Owner application. |
| GET | `/api/admin/tickets` | usable for super_admin | Admin tickets. |
| GET | `/api/admin/tickets/count` | usable for super_admin | Badge count. |
| GET/PATCH | `/api/admin/tickets/:id` | usable for super_admin | Ticket details/status. |
| POST | `/api/admin/tickets/:id/messages` | usable for super_admin | Admin reply. |
| GET | `/api/admin/club-owner-applications` | usable for super_admin | Applications list. |
| GET | `/api/admin/club-owner-applications/count` | usable for super_admin | Badge count. |
| PATCH | `/api/admin/club-owner-applications/:id` | usable for super_admin | Approve/reject. |

## Club Management

| Method | Endpoint | Mobile status | Notes |
| --- | --- | --- | --- |
| POST | `/api/club-management/clubs` | usable | Create club for owner flow. |
| PATCH/DELETE | `/api/club-management/clubs/:id` | usable | Manage club. |
| GET/POST | `/api/club-management/clubs/:id/courts` | usable | Courts. |
| PATCH/DELETE | `/api/club-management/courts/:courtId` | usable | Courts. |
| GET/POST | `/api/club-management/clubs/:id/staff` | usable | Team. |
| PATCH/DELETE | `/api/club-management/clubs/:id/staff/:userId` | usable | Team. |
| PATCH | `/api/club-management/bookings/:id` | usable | Bookings. |
| GET | `/api/club-management/clubs` | missing | Needed to list clubs available to current owner/staff in mobile. |

## Home / Static

| Endpoint | Mobile status | Notes |
| --- | --- | --- |
| `GET /api/home/stats` | missing | Needed to show real stats. Site computes stats in `app/page.tsx`. |
| Static assets under `/images/brand` and `/images/home` | copied | Only brand/static assets copied into mobile app. No uploads copied. |
