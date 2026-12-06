import {
  buildLocalAnswer,
  detectLanguage,
  type ChatReply,
  type ChatSource,
  type ChatTurn,
} from "../lib/chatbotRetrieval";

const CHAT_ENDPOINT =
  (import.meta.env.VITE_CHAT_ENDPOINT as string | undefined)?.trim() || "/api/chat";

const REQUEST_TIMEOUT_MS = 25000;
export const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_TURNS = 8;

const OFFLINE_NOTICE: Record<"en" | "fr" | "ar", string> = {
  en: "The live AI service is not available right now, so this answer comes from Ayoub's verified portfolio knowledge base.",
  fr: "Le service d'IA n'est pas disponible pour le moment : cette réponse provient de la base de connaissances vérifiée du portfolio d'Ayoub.",
  ar: "خدمة الذكاء الاصطناعي ما متوفرة دابا، هاد الجواب كيجي من قاعدة المعلومات الموثقة ديال بورتفوليو أيوب.",
};

export function normalizeChatInput(value: string): string {
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_MESSAGE_LENGTH);
}

function sanitizeSources(value: unknown): ChatSource[] {
  if (!Array.isArray(value)) return [];
  const sources: ChatSource[] = [];
  const seen = new Set<string>();
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const candidate = item as { title?: unknown; href?: unknown };
    if (typeof candidate.title !== "string" || typeof candidate.href !== "string") continue;
    const href = candidate.href.trim();
    const isSafe = href.startsWith("/") || href.startsWith("https://");
    if (!isSafe || seen.has(href)) continue;
    seen.add(href);
    sources.push({ title: candidate.title.slice(0, 120), href });
    if (sources.length >= 4) break;
  }
  return sources;
}

function buildHistory(history: ChatTurn[]): ChatTurn[] {
  return history
    .slice(-MAX_HISTORY_TURNS)
    .map((turn) => ({
      role: turn.role,
      content: turn.content.slice(0, MAX_MESSAGE_LENGTH),
    }))
    .filter((turn) => turn.content.trim().length > 0);
}

/**
 * Sends the conversation to the serverless chat endpoint. If the endpoint is
 * missing, slow, or errors, it falls back to the local verified knowledge base
 * instead of showing a raw failure or inventing an answer.
 */
export async function requestChatReply(history: ChatTurn[]): Promise<ChatReply> {
  const messages = buildHistory(history);
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user") {
    return {
      reply: OFFLINE_NOTICE.en,
      sources: [],
      mode: "knowledge-base",
      notice: OFFLINE_NOTICE.en,
    };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ messages }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorBody = (await response.json().catch(() => null)) as { reply?: unknown } | null;
      if (response.status === 429 && errorBody && typeof errorBody.reply === "string") {
        return {
          reply: errorBody.reply,
          sources: [{ title: "Contact section", href: "/#contact" }],
          mode: "knowledge-base",
          notice: "Message limit reached. Please wait a minute before trying again.",
        };
      }
      throw new Error(`Chat request failed (${response.status})`);
    }

    const data = (await response.json()) as Partial<ChatReply> & { reply?: unknown };
    if (typeof data.reply !== "string" || data.reply.trim().length === 0) {
      throw new Error("Chat response was empty");
    }

    return {
      reply: data.reply.trim().slice(0, 4000),
      sources: sanitizeSources(data.sources),
      mode: data.mode === "ai" ? "ai" : "knowledge-base",
      notice: typeof data.notice === "string" ? data.notice.slice(0, 240) : undefined,
    };
  } catch {
    return {
      ...buildLocalAnswer(last.content),
      notice: OFFLINE_NOTICE[detectLanguage(last.content)],
    };
  } finally {
    window.clearTimeout(timeout);
  }
}
