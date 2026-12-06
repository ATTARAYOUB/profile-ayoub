import { useState } from "react";
import { Reveal, SectionHeading } from "../components/ui/Reveal";
import { missions } from "../data/missions";
import { TerminalConsole } from "../components/ui/TerminalConsole";
import { MapPin, Building2, Wrench, CheckCircle2, AlertCircle, TerminalSquare, ChevronDown, ChevronUp } from "lucide-react";

const statusLabel: Record<string, string> = {
  verified: "Verified",
  "partially-verified": "Partially verified",
};

export function Missions() {
  const [terminalOpen, setTerminalOpen] = useState(true);

  return (
    <section id="missions" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Professional Missions & Field Experience"
          title={
            <>
              On-site interventions
              <span className="text-muted"> across Morocco.</span>
            </>
          }
          description="Verified field missions and healthcare technology interventions. Details are published only when supported by professional records; unconfirmed facility names, dates, and outcomes are explicitly marked."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {missions.map((mission, i) => (
            <Reveal key={`${mission.city}-${mission.facility}-${i}`} delay={i * 0.06}>
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7 hover:border-white/20 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent2 flex items-center gap-2">
                      <MapPin size={13} aria-hidden="true" />
                      {mission.city}, {mission.country}
                    </p>
                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">
                      {mission.facility}
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase ${
                      mission.status === "verified"
                        ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                        : "border-amber-400/20 bg-amber-400/10 text-amber-200"
                    }`}
                  >
                    {mission.status === "verified" ? (
                      <CheckCircle2 size={12} aria-hidden="true" />
                    ) : (
                      <AlertCircle size={12} aria-hidden="true" />
                    )}
                    {statusLabel[mission.status]}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-2">
                    <Building2 size={14} className="text-accent2" aria-hidden="true" />
                    {mission.employer}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.08em]">{mission.period}</span>
                </div>

                <p className="mt-4 text-sm font-medium text-ink/85">{mission.role}</p>
                <p className="mt-3 text-sm text-muted leading-relaxed">{mission.details}</p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-3 flex items-center gap-2">
                      <Wrench size={13} className="text-accent2" aria-hidden="true" />
                      Equipment / scope
                    </h4>
                    <ul className="space-y-2">
                      {mission.equipment.map((item) => (
                        <li key={item} className="text-sm text-muted leading-relaxed flex gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-accent2 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-3">
                      Activities performed
                    </h4>
                    <ul className="space-y-2">
                      {mission.activities.map((item) => (
                        <li key={item} className="text-sm text-muted leading-relaxed flex gap-2">
                          <span className="mt-2 h-1 w-1 rounded-full bg-accent2 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-white/5">
                  <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted mb-3">
                    Results / evidence
                  </h4>
                  <ul className="space-y-2">
                    {mission.outcomes.map((item) => (
                      <li key={item} className="text-sm text-muted leading-relaxed flex gap-2">
                        <span className="mt-2 h-1 w-1 rounded-full bg-accent2 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-muted/80 leading-relaxed">
                    <span className="text-ink/70">Evidence:</span> {mission.evidence}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <p className="text-sm text-muted max-w-3xl">
            Need a Rabat mission added? Provide the facility name, employer, dates, role, equipment, and confirmed activities, and it can be published as a verified entry.
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <div id="terminal" className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent2 border border-accent/10">
                  <TerminalSquare size={18} />
                </span>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent2">Developer Terminal</p>
                  <p className="mt-1 text-sm text-muted">
                    Interactive portfolio shell. Try <code className="text-ink/80">missions</code>, <code className="text-ink/80">help</code>, or <code className="text-ink/80">projects</code>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTerminalOpen((v) => !v)}
                aria-expanded={terminalOpen}
                aria-controls="developer-terminal-panel"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] text-ink/90 hover:border-accent/40 hover:bg-accent/10 transition-all"
              >
                {terminalOpen ? "Close terminal" : "Open terminal"}
                {terminalOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>
            </div>
            {terminalOpen && (
              <div id="developer-terminal-panel" className="p-4 sm:p-5">
                <TerminalConsole />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
