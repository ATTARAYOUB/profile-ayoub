import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { profile } from "../../data/profile";

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  return (
    <footer className="border-t border-white/5 bg-[#060910]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">
            <span className="text-ink">{profile.name}</span>
            <span className="text-muted"> / </span>
            <span className="text-accent2">{profile.brand}</span>
          </p>
          <p className="mt-2 text-sm text-muted max-w-md">
            Built with care in Casablanca. Designed & developed by Ayoub Attar.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink hover:border-accent/50 hover:bg-accent/10 transition-all"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink hover:border-accent/50 hover:bg-accent/10 transition-all"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink hover:border-accent/50 hover:bg-accent/10 transition-all"
          >
            <Mail size={18} />
          </a>
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink hover:border-accent/50 hover:bg-accent/10 transition-all"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted font-mono">
          <p>© {new Date().getFullYear()} Ayoub Attar. All rights reserved.</p>
          <p className="tracking-wide">
            <span className="text-accent2">#</span> built-with-react
          </p>
        </div>
      </div>
    </footer>
  );
}
