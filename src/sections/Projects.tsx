import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, X, ArrowUpRight, Layers } from "lucide-react";
import { Reveal, SectionHeading } from "../components/ui/Reveal";
import { projects, type Project } from "../data/projects";

const filters = ["All", "Web", "Desktop", "Full-Stack"] as const;
type Filter = (typeof filters)[number];

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <Reveal className="h-full">
      <article className={`group h-full flex flex-col rounded-2xl border ${project.highlight ? "border-accent3/50" : "border-white/10"} bg-white/[0.02] overflow-hidden hover:border-accent/30 transition-all duration-300`}>
        <button
          onClick={() => onOpen(project)}
          className="relative aspect-[16/10] overflow-hidden bg-base text-left"
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base/80 via-base/10 to-transparent opacity-80" />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-base/70 backdrop-blur border border-white/10 font-mono text-[10px] tracking-[0.16em] uppercase text-ink/85">
              {project.category}
            </span>
            {project.highlight && (
              <span className="px-3 py-1 rounded-full bg-accent3/20 backdrop-blur border border-accent3/40 font-mono text-[10px] tracking-[0.16em] uppercase text-accent3">
                Featured
              </span>
            )}
          </div>
          <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-base/70 backdrop-blur border border-white/10 font-mono text-[10px] tracking-[0.16em] uppercase text-muted">
            Illustration
          </span>
          <div className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-base opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight size={18} />
          </div>
        </button>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] text-accent2 tracking-wider mb-2">/{project.slug}</p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                {project.title}
              </h3>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted leading-relaxed">{project.tagline}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.06] text-[11px] font-mono text-muted"
              >
                {t}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="px-2.5 py-1 text-[11px] font-mono text-muted">+{project.stack.length - 4}</span>
            )}
          </div>
          <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between gap-4 mt-auto">
            <button
              onClick={() => onOpen(project)}
              className="text-sm text-ink/90 hover:text-accent2 transition-colors inline-flex items-center gap-2"
            >
              View details
              <ArrowUpRight size={14} />
            </button>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors"
              aria-label={`Source: ${project.title} on GitHub`}
            >
              <Github size={16} />
              <span className="hidden sm:inline">Source</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = document.querySelector('[role="dialog"]');
      const focusables = Array.from(
        dialog?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0 }}
      aria-modal="true"
      role="dialog"
      aria-label={project.title}
    >
      <div className="absolute inset-0 bg-base/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-5xl max-h-[88vh] overflow-auto rounded-2xl border border-white/10 bg-[#0c1220] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10 bg-[#0c1220]/90 backdrop-blur">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-accent2 tracking-[0.2em] uppercase">{project.category}</p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink truncate">{project.title}</h3>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink hover:bg-white/5 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-0">
          <div className="bg-base border-b lg:border-b-0 lg:border-r border-white/10 p-5 sm:p-7">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-card">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="mt-4 text-[11px] font-mono text-muted leading-relaxed">
              * Illustrative project visual. See the repository for source code and implementation details.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-base px-5 py-2.5 text-sm font-semibold hover:bg-white transition-colors"
              >
                <Github size={16} />
                View repository
              </a>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <p className="text-base text-ink/90 leading-relaxed">{project.description}</p>

            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted mb-3">The problem</p>
              <p className="text-sm text-muted leading-relaxed">{project.problem}</p>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted mb-3">Key features</p>
              <ul className="space-y-3">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-muted leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent2 flex-none" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted mb-3">Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-[12px] font-mono text-ink/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent2 transition-colors"
              >
                <ExternalLink size={15} />
                {project.repo.replace("https://", "")}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32 bg-base2">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
          <SectionHeading
            eyebrow="Projects"
            title={
              <>
                Real projects.
                <span className="text-muted"> Real problem-solving.</span>
              </>
            }
            description="A selection of work pulled from my public GitHub — spanning web apps, desktop systems, and secure software."
          />
          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2 text-muted">
              <Layers size={16} className="text-accent2" />
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase">{projects.length} projects</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="mb-10">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-all ${
                    active
                      ? "bg-ink text-base border-ink"
                      : "bg-transparent text-muted border-white/10 hover:border-white/25 hover:text-ink"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <ProjectCard key={p.slug} project={p} onOpen={setSelected} />
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <a
            href="https://github.com/ATTARAYOUB?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-sm text-muted hover:text-ink transition-colors group"
          >
            <span className="h-px w-10 bg-white/15 group-hover:bg-accent2/50 transition-colors" />
            See more on GitHub
            <ArrowUpRight size={15} />
            <span className="h-px w-10 bg-white/15 group-hover:bg-accent2/50 transition-colors" />
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
