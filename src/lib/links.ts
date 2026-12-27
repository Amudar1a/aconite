/**
 * Ссылки на бота: t.me/<бот>?start=<метка>. Telegram разрешает в метке латиницу, цифры, «_» и «-», до 64 знаков.
 * - e_<id события> — «Поделиться» на карточке: бот сразу показывает это событие;
 * - остальное — место, где дали ссылку (f1_prague, habr): в /stats видно, откуда пришли люди.
 *   Дисциплина в метке (football, f1, cs2, dota2) сокращает настройку: у новичка отмечена только она.
 */
import { calTitle } from "./calendar";
import { cityForTz, SPORTS } from "./catalog";
import { eventDay } from "./events";
import { messages, type Lang } from "./i18n";
import { formatDayMonth, formatTime } from "./time";
import type { SportEvent, SportId } from "./types";

export const BOT_USERNAME = "acon1te_bot";

const EVENT = "e_";
/** Метка тех, кто пришёл по «Поделиться»: share_cs2 */
export const SHARE = "share";

export const botLink = (start: string) => `https://t.me/${BOT_USERNAME}?start=${start}`;

/** id события вместе с приставкой должен уместиться в правила Telegram */
export const canShare = (eventId: string) => /^[\w-]{1,62}$/.test(eventId);

/** Что пришло вместе с /start. Слишком длинное и с чужими знаками не запоминаем */
export function parseStart(payload = ""): { eventId?: string; label?: string } {
  if (payload.startsWith(EVENT)) {
    const eventId = payload.slice(EVENT.length);
    return canShare(eventId) ? { eventId } : {};
  }
  const label = payload.toLowerCase();
  return /^[a-z0-9][a-z0-9_-]{0,31}$/.test(label) ? { label } : {};
}

/** Дисциплины из метки: «f1_prague» → F1. Ни одной нет — undefined */
export function sportsFromLabel(label?: string | null): SportId[] | undefined {
  const words = new Set((label ?? "").split(/[_-]/).map((w) => (w === "dota" ? "dota2" : w)));
  const found = SPORTS.filter((s) => s.available && words.has(s.id)).map((s) => s.id);
  return found.length ? found : undefined;
}

/** Окно Telegram «кому отправить» с готовым сообщением о событии. Время — с городом: у друга может быть другой пояс */
export function shareUrl(e: SportEvent, tz: string, lang: Lang): string {
  const day = formatDayMonth(eventDay(e, tz), lang);
  const when = e.timeTbd ? day : `${day}, ${formatTime(new Date(e.startsAt), tz)} (${cityForTz(tz, lang)})`;
  const text = [calTitle(e), when, messages(lang).event.shareHint].join("\n");
  return `https://t.me/share/url?url=${encodeURIComponent(botLink(EVENT + e.id))}&text=${encodeURIComponent(text)}`;
}
