import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { chatbotWelcomeMessage } from "../../data/chatbotKnowledge";
import { CHAT_FALLBACK } from "../../lib/chatbotRetrieval";
import { normalizeChatInput, requestChatReply } from "../../services/chatbotService";
import { ChatWindow } from "./ChatWindow";
import type { ChatUiMessage } from "./ChatMessage";

let messageCounter = 0;
function nextMessageId() {
  messageCounter += 1;
  return `chat-${Date.now()}-${messageCounter}`;
}

export function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [unread, setUnread] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatUiMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: chatbotWelcomeMessage,
    },
  ]);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const openRef = useRef(open);
  const sendingRef = useRef(false);

  useEffect(() => {
    openRef.current = open;
    if (open) setUnread(false);
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    setCollapsed(false);
    window.requestAnimationFrame(() => buttonRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        close();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  useEffect(() => {
    if (!open || collapsed) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 150);
    return () => window.clearTimeout(timer);
  }, [open, collapsed]);

  const send = async (raw: string) => {
    const content = normalizeChatInput(raw);
    if (!content || sendingRef.current) return;

    sendingRef.current = true;
    setCollapsed(false);
    setInput("");

    const userMessage: ChatUiMessage = { id: nextMessageId(), role: "user", content };
    const history = [...messages, userMessage].map(({ role, content: text }) => ({
      role,
      content: text,
    }));

    setMessages((current) => [...current, userMessage]);
    setTyping(true);

    try {
      const reply = await requestChatReply(history);
      setMessages((current) => [
        ...current,
        {
          id: nextMessageId(),
          role: "assistant",
          content: reply.reply,
          sources: reply.sources,
          notice: reply.notice,
        },
      ]);
      if (!openRef.current) setUnread(true);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: nextMessageId(),
          role: "assistant",
          content: CHAT_FALLBACK,
          sources: [{ title: "Contact Ayoub", href: "/#contact" }],
        },
      ]);
    } finally {
      sendingRef.current = false;
      setTyping(false);
    }
  };

  const toggleOpen = () => {
    if (open) close();
    else {
      setOpen(true);
      setCollapsed(false);
      setUnread(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open ? (
          <ChatWindow
            messages={messages}
            typing={typing}
            input={input}
            collapsed={collapsed}
            inputRef={inputRef}
            onInputChange={setInput}
            onSend={send}
            onClose={close}
            onToggleCollapsed={() => setCollapsed((value) => !value)}
          />
        ) : null}
      </AnimatePresence>

      <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[60] sm:right-6">
        <motion.button
          ref={buttonRef}
          type="button"
          onClick={toggleOpen}
          aria-label={
            open
              ? "Close Ayoub's AI assistant"
              : "Ask AI — open Ayoub's AI assistant"
          }
          aria-expanded={open}
          aria-controls="portfolio-chat"
          whileHover={reduce ? undefined : { scale: 1.03 }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          className="group relative inline-flex items-center gap-2.5 rounded-full border border-accent2/40 bg-gradient-to-r from-accent to-accent2 px-4 py-3 font-display text-sm font-semibold text-white shadow-[0_12px_40px_-12px_rgba(34,211,238,0.65)] transition-colors hover:from-accent2 hover:to-accent focus-visible:outline-offset-4"
        >
          {!open && !reduce ? (
            <span className="absolute inset-0 -z-10 rounded-full bg-accent2/30 animate-ping" aria-hidden="true" />
          ) : null}
          <MessageCircle size={20} strokeWidth={2.2} aria-hidden="true" />
          <span className="hidden sm:inline">{open ? "Close" : "Ask AI"}</span>
          <Sparkles size={14} className="hidden opacity-80 sm:inline" aria-hidden="true" />
          {unread ? (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-base bg-emerald-400" aria-hidden="true">
              <span className="h-1.5 w-1.5 rounded-full bg-base" />
            </span>
          ) : null}
          <span className="sr-only">Chat with Ayoub Attar&apos;s verified portfolio assistant</span>
        </motion.button>
      </div>
    </>
  );
}
