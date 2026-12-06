import { MapPin } from "lucide-react";
import { Reveal, SectionHeading } from "../components/ui/Reveal";
import { profile } from "../data/profile";
import { languageSummary, profileStats } from "../data/stats";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-base2">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="About"
              title={
                <>
                  A practical mind for
                  <span className="text-muted"> healthcare &amp; software.</span>
                </>
              }
            />
            <Reveal delay={0.1} className="mt-8">
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-accent/[0.08] via-base to-accent2/[0.08] p-4">
                <div className="relative h-20 w-20 shrink-0">
                  <div
                    className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent/40 to-accent2/40 blur-md"
                    aria-hidden="true"
                  />
                  <img
                    src={profile.avatar}
                    alt="Ayoub Attar — professional profile photo"
                    className="relative h-20 w-20 rounded-full border border-accent2/40 object-cover object-center"
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold tracking-tight text-ink">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-muted">{profile.title}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    <MapPin size={11} className="text-accent2" aria-hidden="true" />
                    {profile.location}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="mt-6">
              <div className="relative aspect-[4/3] rounded-2xl border border-white/10 bg-base overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-60" />
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div className="font-mono text-[11px] text-muted tracking-wider">
                      <p className="text-accent2">// profile.ts</p>
                      <p className="mt-4"><span className="text-[#c084fc]">const</span> <span className="text-ink/90">developer</span> = {"{"}</p>
                      <p className="pl-4">name: <span className="text-[#86efac]">&quot;Ayoub Attar&quot;</span>,</p>
                      <p className="pl-4">alias: <span className="text-[#86efac]">&quot;Eagle1st&quot;</span>,</p>
                      <p className="pl-4">base: <span className="text-[#86efac]">&quot;Casablanca, MA&quot;</span>,</p>
                      <p className="pl-4">focus: <span className="text-[#86efac]">&quot;Healthcare + software&quot;</span>,</p>
                      <p>{"}"};</p>
                    </div>
                    <span className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-accent2 font-mono text-xs">
                      &lt;/&gt;
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Healthcare Tech", "Automation", "Software", "IT"].map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[11px] font-mono text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <div className="space-y-6">
              {profile.about.map((p, i) => (
                <Reveal key={i} delay={0.1 * i}>
                  <p className="text-base sm:text-lg text-muted leading-relaxed">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25} className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {profileStats.map((s) => (
                <div key={s.label} className="border-t border-white/10 pt-4">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm text-muted leading-snug">{s.label}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted/80 leading-snug">
                    {s.detail}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.35} className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div>
                <span className="text-muted">Location</span>
                <p className="text-ink mt-1">{profile.location}</p>
              </div>
              <div>
                <span className="text-muted">Email</span>
                <p className="mt-1">
                  <a href={`mailto:${profile.email}`} className="text-ink hover:text-accent2 transition-colors">
                    {profile.email}
                  </a>
                </p>
              </div>
              <div>
                <span className="text-muted">Languages</span>
                <p className="text-ink mt-1">{languageSummary}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
