import { useEffect, useState } from "react";
import { Menu, X, Github, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Missions", href: "#missions" },

  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-base/80 backdrop-blur-xl border-b border-white/5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 h-20 flex items-center justify-between" aria-label="Primary">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go("#home");
          }}
          className="group flex items-center gap-3 font-display tracking-tight"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-accent2 font-mono text-sm group-hover:border-accent/50 transition-colors">
            A
          </span>
          <span className="text-[15px] font-semibold tracking-[0.18em] text-ink/90">
            {profile.brand}
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {links.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.href);
                    }}
                    className={`relative text-[13px] tracking-wide transition-colors py-2 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {l.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-px bg-gradient-to-r from-accent to-accent2 transition-all duration-300 ${
                        isActive ? "w-full opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] text-ink/90 hover:border-accent/50 hover:bg-accent/10 transition-all"
          >
            <Github size={15} />
            <span>GitHub</span>
            <ArrowUpRight size={14} className="text-muted" />
          </a>
        </div>

        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={`md:hidden overflow-y-auto border-t border-white/5 bg-base/95 backdrop-blur-xl transition-all duration-300 ${
          open ? "max-h-[calc(100vh-4.5rem)]" : "max-h-0 border-transparent"
        }`}
      >
        <ul className="px-5 py-4 flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                tabIndex={open ? 0 : -1}
                aria-current={active === l.href.slice(1) ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
                className={`block py-3 text-sm tracking-wide border-b border-white/5 ${
                  active === l.href.slice(1) ? "text-ink" : "text-muted"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="inline-flex items-center gap-2 text-sm text-ink/90"
            >
              <Github size={16} className="text-accent2" />
              <span>GitHub</span>
              <ArrowUpRight size={14} className="text-muted" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
