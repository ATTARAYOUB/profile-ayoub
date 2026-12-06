import { useEffect, useRef, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Maximize2, Minus, Send, ShieldCheck, X } from "lucide-react";
import { profile } from "../../data/profile";
import { ChatMessage, type ChatUiMessage } from "./ChatMessage";
import { SuggestedQuestions } from "./SuggestedQuestions";
import { TypingIndicator } from "./TypingIndicator";
import { MAX_MESSAGE_LENGTH } from "../../services/chatbotService";

type Props = {
  messages: ChatUiMessage[];
  typing: boolean;
  input: string;
  collapsed: boolean;
  inputRef: RefObject<HTMLTextAreaElement>;
  onInputChange: (value: string) => void;
  onSend: (value: string) => void;
  onClose: () => void;
  onToggleCollapsed: () => void;
};

export function ChatWindow({
  messages,
  typing,
  input,
  collapsed,
  inputRef,
  onInputChange,
  onSend,
  onClose,
  onToggleCollapsed,
}: Props) {
  const reduce = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasUserMessage = messages.some((message) => message.role === "user");
  const canSend = input.trim().length > 0 && !typing;

  useEffect(() => {
    if (collapsed) return;
    const node = scrollRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [messages, typing, collapsed]);

  return (
    <motion.section
      id="portfolio-chat"
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      aria-describedby="chat-disclaimer"
      initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed bottom-[5.25rem] left-3 right-3 z-[60] flex flex-col overflow-hidden rounded-2xl border border-accent/25 bg-base/95 shadow-glow backdrop-blur-xl sm:left-auto sm:right-6 sm:w-[400px] ${
        collapsed ? "" : "h-[min(600px,calc(100dvh-7rem))]"
      }`}
    >
      <header className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-accent/15 via-base2 to-accent2/10 px-3.5 py-3">
        <span className="relative shrink-0">
          <img
            src={profile.avatar}
            alt="Ayoub Attar — professional profile photo"
            className="h-10 w-10 rounded-full border border-accent2/50 object-cover object-center"
            width={40}
            height={40}
            decoding="async"
          />
          <span
            className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-base bg-emerald-400"
            aria-hidden="true"
          />
        </span>

        <div className="min-w-0 flex-1">
          <h2 id="chat-title" className="truncate font-display text-[14px] font-semibold tracking-tight text-ink">
            Ayoub&apos;s AI Assistant
          </h2>
          <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
            <ShieldCheck size={10} className="text-emerald-400" aria-hidden="true" />
            Verified portfolio data
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand chat" : "Minimize chat"}
            aria-expanded={!collapsed}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/10 hover:text-ink"
          >
            {collapsed ? <Maximize2 size={15} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/10 hover:text-ink"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      </header>

      {collapsed ? null : (
        <>
          <div
            ref={scrollRef}
            className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-3.5 py-4"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {typing ? <TypingIndicator /> : null}

            {!hasUserMessage ? (
              <div className="pt-1">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Suggested questions
                </p>
                <SuggestedQuestions onSelect={onSend} disabled={typing} />
              </div>
            ) : null}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (canSend) onSend(input);
            }}
            className="border-t border-white/10 bg-base2/60 px-3 pb-2.5 pt-2.5"
          >
            <div className="flex items-end gap-2">
              <label htmlFor="chat-input" className="sr-only">
                Ask about Ayoub&apos;s experience, projects, skills or background
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(event) => onInputChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    if (canSend) onSend(input);
                  }
                }}
                rows={1}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder="Ask about experience, projects, skills…"
                className="max-h-24 min-h-[42px] flex-1 resize-none rounded-xl border border-white/10 bg-base/70 px-3 py-2.5 text-[13px] leading-relaxed text-ink placeholder:text-muted/70 focus:border-accent2/50 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!canSend}
                aria-label="Send message"
                className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-accent text-white transition-colors hover:bg-accent2 hover:text-base disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-muted"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-3 px-0.5 font-mono text-[9.5px] text-muted/70">
              <span>Answers use verified portfolio data only.</span>
              <span aria-hidden="true">
                {input.length}/{MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <p id="chat-disclaimer" className="sr-only">
              This assistant answers only from Ayoub Attar&apos;s verified portfolio information.
              If an answer is not available, it will ask you to contact Ayoub directly.
            </p>
          </form>
        </>
      )}
    </motion.section>
  );
}
