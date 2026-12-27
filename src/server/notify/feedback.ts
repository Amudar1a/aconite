/**
 * Связь с автором. Обычный текст боту уходит владельцу (OWNER_TELEGRAM_ID), он отвечает на него в Telegram
 * («Ответить»), и бот доставляет ответ. В базе переписка не хранится: кому отвечать, видно по первой строке.
 */
import type { Lang } from "@/lib/i18n";
import type { TelegramUser } from "@/lib/telegram";
import { ownerId } from "../stats";
import { escapeHtml, sendMessage, TelegramError } from "../telegram-bot";
import { userLang } from "../users-repo";
import { markBlocked } from "./run";

const ISSUES_URL = "https://github.com/opusitach/aconite/issues";
/** Больше этого от одного человека за час не передаём, иначе через бота владельца можно завалить сообщениями */
const PER_HOUR = 20;
/** Telegram принимает до 4096 знаков, запас — на первую строку */
const PART = 3500;

const TEXT = {
  ru: {
    sent: "Передал автору. Ответ пришлю сюда. Что я умею: /help",
    sentNoProfile: "Передал автору. Профиль ты удалил, поэтому сам я тебе не пишу: чтобы получить ответ, нажми /start.",
    failed: `Передать автору не получилось. Напиши ему <a href="${ISSUES_URL}">на GitHub</a>.`,
    tooMany: "Слишком много сообщений подряд. Попробуй через час.",
    textOnly: "Я передаю только текст. Напиши, пожалуйста, словами.",
    answer: "Ответ автора",
  },
  en: {
    sent: "Passed on to the author. I'll send the reply here. What I can do: /help",
    sentNoProfile: "Passed on to the author. You deleted your profile, so I don't message you first: tap /start to get the reply.",
    failed: `Couldn't pass it on to the author. Please write <a href="${ISSUES_URL}">on GitHub</a>.`,
    tooMany: "Too many messages in a row. Please try again in an hour.",
    textOnly: "I can only pass on text. Please put it in words.",
    answer: "Reply from the author",
  },
};

/** Первая строка пересланного. id — сразу после «от»: имя, которое человек выбирает сам, подменить его не может */
const FROM = /^\S+ Сообщение от (\d+)/;

/** Части по PART знаков; эмодзи пополам не режем */
function parts(text: string): string[] {
  const chars = [...text];
  return Array.from({ length: Math.ceil(chars.length / PART) }, (_, i) => chars.slice(i * PART, (i + 1) * PART).join(""));
}

const sentAt = new Map<number, number[]>();
/** Превышен ли предел за час. Если нет — засчитывает и это сообщение */
function tooMany(userId: number, now = Date.now()): boolean {
  const recent = (sentAt.get(userId) ?? []).filter((t) => now - t < 3600_000);
  if (recent.length >= PER_HOUR) return true;
  sentAt.set(userId, [...recent, now]);
  return false;
}

/** Текст человека — владельцу */
export async function toOwner(from: TelegramUser, text: string, lang: Lang, log: (s: string) => void): Promise<void> {
  const t = TEXT[lang];
  const owner = ownerId();
  if (!owner) return sendMessage(from.id, t.failed);
  if (tooMany(from.id)) return sendMessage(from.id, t.tooMany);
  const who = [from.id, from.first_name, from.username && `@${from.username}`].filter(Boolean).join(" · ");
  try {
    for (const part of parts(text)) await sendMessage(owner, `✉️ Сообщение от ${escapeHtml(who)}\n\n${escapeHtml(part)}`);
  } catch (err) {
    log(`✘ бот: сообщение не передано владельцу: ${err instanceof Error ? err.message : err}`);
    return sendMessage(from.id, t.failed);
  }
  await sendMessage(from.id, (await userLang(from.id)) ? t.sent : t.sentNoProfile);
}

/** Фото, голосовое, стикер… */
export const textOnly = (userId: number, lang: Lang) => sendMessage(userId, TEXT[lang].textOnly);

/** Текст владельца — человеку, на чьё сообщение он ответил. Владельцу пишем только по-русски, как и в /stats */
export async function fromOwner(owner: number, text: string, repliedTo: string | undefined, log: (s: string) => void): Promise<void> {
  const to = Number(repliedTo?.match(FROM)?.[1]);
  if (!to) return sendMessage(owner, "Чтобы ответить человеку, нажми «Ответить» на его сообщении. Просто текст я никому не передаю.");
  const lang = await userLang(to);
  if (!lang) return sendMessage(owner, "Не отправил: этот человек удалил профиль, и я обещал ему больше не писать.");
  try {
    for (const part of parts(text)) await sendMessage(to, `<b>${TEXT[lang].answer}</b>\n\n${escapeHtml(part)}`);
  } catch (err) {
    if (err instanceof TelegramError && err.forbidden) {
      await markBlocked(to);
      return sendMessage(owner, "Не доставлено: человек заблокировал бота.");
    }
    log(`✘ бот: ответ владельца не доставлен: ${err instanceof Error ? err.message : err}`);
    return sendMessage(owner, "Не доставлено: Telegram не принял сообщение. Попробуй ещё раз чуть позже.");
  }
  await sendMessage(owner, "Доставлено.");
}
