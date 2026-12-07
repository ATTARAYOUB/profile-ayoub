import { Reveal, SectionHeading } from "../components/ui/Reveal";
import { skillGroups } from "../data/skills";
import { Code2, Database, Cpu, PanelsTopLeft, HeartPulse, Monitor, Server, Settings } from "lucide-react";

const icons = [Code2, Monitor, Server, Database, HeartPulse, PanelsTopLeft, Cpu, Settings];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-base">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Skills"
            title={
              <>
                Tools I use to
                <span className="text-muted"> make things work.</span>
              </>
            }
            description="A practical stack shaped by real work — from hospital pharmacy automation and IT support to web, desktop, and database systems."
          />
          <Reveal delay={0.1} className="lg:pb-2">
            <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
              / verified by shipped work
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.title} delay={i * 0.06}>
                <div className="group relative h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7 hover:border-accent/30 hover:bg-white/[0.035] transition-all duration-300">
                  <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/50 transition-all duration-500" />
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent2 border border-accent/10">
                      <Icon size={20} />
                    </div>
                    <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink tracking-tight">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed min-h-[40px]">
                    {group.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center px-3 py-1.5 rounded-md bg-base border border-white/[0.07] text-[12px] text-ink/85 font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}

          <Reveal delay={skillGroups.length * 0.06}>
            <div className="relative h-full rounded-2xl border border-dashed border-white/10 p-7 flex flex-col justify-between min-h-[220px]">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-accent2 uppercase mb-4">Always learning</p>
                <h3 className="font-display text-xl font-semibold text-ink tracking-tight">
                  Growing the toolkit.
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  Currently deepening my craft in modern front-end architecture, healthcare systems integration, automation workflows, and scalable software design.
                </p>
              </div>
              <div className="mt-6 font-mono text-xs text-muted">
                <span className="text-accent2">next:</span> better systems, cleaner experiences
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
