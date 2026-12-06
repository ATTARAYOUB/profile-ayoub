import { Reveal, SectionHeading } from "../components/ui/Reveal";
import { experience } from "../data/experience";
import { healthcareTenureLabel } from "../data/stats";
import { Briefcase } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 bg-base">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Experience"
                title={
                  <>
                    Where I&apos;ve
                    <span className="text-muted"> contributed.</span>
                  </>
                }
                description="Professional roles across healthcare technology, IT, and software that shaped my practical approach."
              />
              <Reveal delay={0.15} className="mt-8 hidden lg:flex items-center gap-3 text-sm text-muted">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent2 border border-accent/10">
                  <Briefcase size={18} />
                </span>
                <span>{healthcareTenureLabel} in healthcare technology &amp; IT</span>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative">
              <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/50 via-white/10 to-transparent" aria-hidden="true" />
              <div className="space-y-10">
                {experience.map((item, i) => (
                  <Reveal key={`${item.company}-${item.role}-${i}`} delay={i * 0.06}>
                    <article className="relative pl-10 sm:pl-14">
                      <span className="absolute left-0 top-1.5 flex h-4 w-4 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-accent/40 bg-base">
                        <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-accent2" />
                      </span>

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                        <div>
                          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent2 mb-2">
                            {item.period}
                          </p>
                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-base text-ink/80">
                            {item.company}
                            <span className="text-muted"> · {item.location}</span>
                          </p>
                        </div>
                      </div>

                      <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-2xl">
                        {item.description}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex gap-3 text-sm text-muted/90 leading-relaxed">
                            <span className="mt-2 h-px w-3 bg-white/20 flex-none" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
