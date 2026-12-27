# Политика конфиденциальности Aconite

*Обновлено 27 декабря 2026 г. · [English version below](#privacy-policy-aconite)*

Aconite — Telegram-бот [@acon1te_bot](https://t.me/acon1te_bot) и мини-приложение с личным спортивным расписанием. Это некоммерческий проект: без рекламы, без платных функций, данные никому не продаются и не передаются.

## Какие данные хранятся

Когда ты открываешь приложение или пишешь боту, Telegram передаёт нам часть данных аккаунта. Мы сохраняем:

- **Telegram ID, имя, username и язык Telegram** — чтобы узнавать тебя и писать на твоём языке;
- **настройки из приложения** — часовой пояс, дисциплины, выбранные команды, пилотов F1, время дайджеста, напоминания, пауза уведомлений и язык;
- **служебные отметки** — время последнего визита, какие уведомления уже отправлены (чтобы не прислать дважды), заблокирован ли бот;
- **метку ссылки, по которой ты пришёл** — например, `f1_prague`. Если событием с тобой поделился друг, сохраняется только дисциплина: ни имени друга, ни самого события мы не записываем.

Мы **не** получаем и не храним номер телефона, геолокацию, контакты, платёжные данные и твою переписку в Telegram. Команды боту сразу обрабатываются и не сохраняются.

## Сообщения автору

Обычный текст, который ты пишешь боту, он пересылает владельцу проекта вместе с твоим именем, username и Telegram ID, чтобы тебе можно было ответить. В базе эти сообщения не хранятся, но остаются в переписке владельца с ботом в Telegram. Команда /delete их не удаляет.

## Зачем

Чтобы показывать твоё расписание и присылать дайджест, напоминания и результаты, которые включены в настройках. И ещё — чтобы владелец проекта видел общую статистику.

## Общая статистика

В статистике владелец проекта видит только общие числа:

- сколько людей пользуется ботом, сколько новых и сколько открывало приложение в каждый из дней;
- сколько человек выбрали каждую дисциплину и самые популярные команды;
- сколько человек прошли настройку и сколько заблокировали бота;
- сколько человек пришло по каждой метке ссылки, сколько из них прошли настройку и продолжают заходить.

Имён, Telegram ID и списка людей в статистике нет. Мы не записываем, что ты нажимаешь и какие матчи открываешь. Сторонних сервисов аналитики нет: числа считает сам сервер проекта.

## Где и сколько хранится

- Данные хранятся в базе PostgreSQL на сервере проекта.
- Профиль хранится, пока ты его не удалишь.
- Журнал отправленных уведомлений очищается через 30 дней.
- Число посетителей за каждый день хранится бессрочно. По нему нельзя узнать, кто заходил.
- Расписание матчей берётся из открытых источников (OpenF1, Jolpica-F1, football-data.org, PandaScore); твои данные им не передаются.

## Как удалить данные

- Отправь боту команду **/delete** и нажми «Удалить» — профиль и история уведомлений удалятся сразу. Копия настроек на устройстве сбросится, когда снова откроешь приложение. Если потом снова откроешь приложение или нажмёшь /start, профиль создастся заново.
- После удаления ты пропадёшь и из общей статистики. Останется только число посетителей по дням: оно ни с кем не связано.
- Если заблокировать бота, он перестанет присылать сообщения, но профиль останется до /delete.

## Связь

Вопросы и просьбы — просто напиши боту [@acon1te_bot](https://t.me/acon1te_bot) или создай [Issue в репозитории проекта](https://github.com/opusitach/aconite/issues): его увидят все.

---

# Privacy Policy (Aconite)

*Updated 27 December 2026*

Aconite is the Telegram bot [@acon1te_bot](https://t.me/acon1te_bot) and mini app with a personal sports schedule. It is a non-commercial project: no ads, no paid features, and your data is never sold or shared.

## What we store

When you open the app or message the bot, Telegram passes us part of your account data. We store:

- **Telegram ID, name, username and Telegram language** — to recognise you and reply in your language;
- **your app settings** — time zone, sports, chosen teams and F1 drivers, digest time, reminders, notification pause and language;
- **service records** — when you last visited, which notifications were already sent (so none is sent twice), and whether the bot is blocked;
- **the label of the link you came from** — for example, `f1_prague`. If a friend shared an event with you, only the sport is stored: we record neither the friend's name nor the event itself.

We do **not** receive or store your phone number, location, contacts, payment details or your Telegram chats. Bot commands are processed immediately and not saved.

## Messages to the author

Regular text you write to the bot is forwarded to the project owner together with your name, username and Telegram ID, so that you can get a reply. These messages are not kept in the database, but they stay in the owner's Telegram chat with the bot. /delete does not remove them.

## Why

To show your schedule and send the digest, reminders and results you turned on. Also, to let the project owner see overall statistics.

## Overall statistics

In the statistics, the project owner sees only totals:

- how many people use the bot, how many are new, and how many opened the app on each day;
- how many people picked each sport, and the most popular teams;
- how many people finished the setup and how many blocked the bot;
- how many people came from each link label, and how many of them finished the setup and keep visiting.

The statistics contain no names, Telegram IDs or list of people. We do not record what you tap or which matches you open. There are no third-party analytics services: the project's own server does the counting.

## Where and for how long

- Data is kept in a PostgreSQL database on the project's server.
- Your profile is kept until you delete it.
- The log of sent notifications is cleared after 30 days.
- The number of visitors for each day is kept indefinitely. It cannot show who visited.
- Match schedules come from open sources (OpenF1, Jolpica-F1, football-data.org, PandaScore); none of your data is sent to them.

## Deleting your data

- Send **/delete** to the bot and tap “Delete” — your profile and notification history are removed immediately. The copy of your settings on the device is reset the next time you open the app. If you open the app or tap /start again later, a new profile is created.
- Deleting your profile also removes you from the overall statistics. Only the daily visitor numbers remain, and they are not linked to anyone.
- Blocking the bot stops all messages, but the profile stays until /delete.

## Contact

Questions and requests: just write to the bot [@acon1te_bot](https://t.me/acon1te_bot), or open an [issue in the project repository](https://github.com/opusitach/aconite/issues), which is visible to everyone.
