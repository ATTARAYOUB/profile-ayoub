import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../../data/profile";
import type { ChatSource } from "../../lib/chatbotRetrieval";

export type ChatUiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  notice?: string;
};

const LINK_PATTERN = /(https?:\/\/[^\s<>()]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;

function renderLinkedText(text: string) {
  const parts = text.split(LINK_PATTERN).filter((part) => part.length > 0);
  return parts.map((part, index) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={`${part}-${index}`}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent2 underline decoration-accent2/30 underline-offset-2 hover:decoration-accent2 break-words"
        >
          {part}
        </a>
      );
    }
    if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(part)) {
      return (
        <a
          key={`${part}-${index}`}
          href={`mailto:${part}`}
          className="text-accent2 underline decoration-accent2/30 underline-offset-2 hover:decoration-accent2 break-words"
        >
          {part}
        </a>
      );
    }
    return <span key={`text-${index}`}>{part}</span>;
  });
}

export function ChatMessage({ message }: { message: ChatUiMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div className="mt-0.5 shrink-0">
        {isUser ? (
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] font-mono text-[10px] uppercase tracking-wider text-muted">
            You
          </span>
        ) : (
          <img
            src={profile.avatar}
            alt="Ayoub Attar — professional profile photo"
            className="h-8 w-8 rounded-full border border-accent2/40 object-cover object-center"
            width={32}
            height={32}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      <div className={`min-w-0 max-w-[85%] ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-line ${
            isUser
              ? "rounded-tr-sm bg-accent text-white"
              : "rounded-tl-sm border border-white/10 bg-white/[0.04] text-ink/90"
          }`}
        >
          {renderLinkedText(message.content)}
        </div>

        {!isUser && message.notice ? (
          <p className="mt-1.5 px-1 font-mono text-[10px] leading-relaxed text-muted/80">
            {message.notice}
          </p>
        ) : null}

        {!isUser && message.sources && message.sources.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {message.sources.map((source) => {
              const external = source.href.startsWith("https://");
              const isEmail = source.href.startsWith("mailto:");
              return (
                <a
                  key={source.href}
                  href={source.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-base/60 px-2.5 py-1 font-mono text-[10px] text-muted transition-colors hover:border-accent2/40 hover:text-ink"
                >
                  {isEmail ? <Mail size={10} aria-hidden="true" /> : null}
                  {source.title}
                  {external ? <ArrowUpRight size={10} aria-hidden="true" /> : null}
                </a>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
