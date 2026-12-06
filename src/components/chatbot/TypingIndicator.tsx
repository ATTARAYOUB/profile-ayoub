import { profile } from "../../data/profile";
export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2.5" role="status" aria-live="polite">
      <img
        src={profile.avatar}
        alt="Ayoub Attar — professional profile photo"
        className="h-8 w-8 rounded-full border border-accent2/40 object-cover object-center"
        width={32}
        height={32}
        loading="lazy"
        decoding="async"
      />
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.04] px-3.5 py-3">
        <span className="sr-only">Ayoub&apos;s assistant is typing</span>
        <span className="h-1.5 w-1.5 rounded-full bg-accent2/70 animate-bounce [animation-delay:-0.3s]" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent2/70 animate-bounce [animation-delay:-0.15s]" aria-hidden="true" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent2/70 animate-bounce" aria-hidden="true" />
      </div>
    </div>
  );
}
