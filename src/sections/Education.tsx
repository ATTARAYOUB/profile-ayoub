import { Reveal, SectionHeading } from "../components/ui/Reveal";
import { education } from "../data/education";
import {
  obtainedCertifications,
  trainingCourses,
  type CertificationItem,
} from "../data/certifications";
import { profile } from "../data/profile";
import { Award, BookOpen, ExternalLink, GraduationCap, Languages } from "lucide-react";

function formatCredentialMeta(item: CertificationItem): string {
  const parts: string[] = [];
  if (item.issued) parts.push(`Issued ${item.issued}`);
  if (item.expires) parts.push(`Expires ${item.expires}`);
  if (parts.length === 0) return item.source === "LinkedIn" ? "LinkedIn credential" : "Verified record";
  return parts.join(" · ");
}

function CredentialCard({ item, delay = 0 }: { item: CertificationItem; delay?: number }) {
  const meta = formatCredentialMeta(item);
  return (
    <Reveal delay={delay}>
      <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-colors h-full">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent2">
            {meta}
          </p>
          <span className="text-xs text-muted">{item.issuer}</span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h4 className="font-display text-lg font-semibold text-ink leading-snug">
            {item.name}
          </h4>
          {item.level && (
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-accent2">
              {item.level}
            </span>
          )}
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
            {item.kind === "certification" ? "Certification" : "Training"}
          </span>
        </div>

        <p className="mt-4 text-sm text-muted leading-relaxed">{item.details}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
          {item.credentialId && (
            <span className="font-mono text-[11px] text-ink/70">ID: {item.credentialId}</span>
          )}
          <span className="font-mono text-[11px] text-muted/80">Source: {item.source}</span>
          {item.credentialUrl && (
            <a
              href={item.credentialUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-accent2 hover:text-accent transition-colors"
            >
              Verify credential <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32 bg-base2">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education, Certifications & Languages"
          title={
            <>
              Foundations
              <span className="text-muted"> & continuous growth.</span>
            </>
          }
          description="Formal training, verified credentials, and languages that support my healthcare technology and software work. Certification counts include only documented credentials, not courses or training."
        />

        <div className="mt-14 grid lg:grid-cols-2 gap-10">
          <div>
            <Reveal className="flex items-center gap-3 mb-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent2 border border-accent/10">
                <GraduationCap size={18} />
              </span>
              <h3 className="font-display text-xl font-semibold text-ink">Education</h3>
            </Reveal>
            <div className="space-y-5">
              {education.map((item, i) => (
                <Reveal key={item.degree} delay={i * 0.06}>
                  <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-colors">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent2">
                        {item.period}
                      </p>
                      <span className="text-xs text-muted">{item.location}</span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-semibold text-ink leading-snug">
                      {item.degree}
                    </h4>
                    <p className="mt-1 text-sm text-ink/75">{item.school}</p>
                    <p className="mt-4 text-sm text-muted leading-relaxed">{item.details}</p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent2 border border-accent/10">
                  <Languages size={16} />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">Languages</h3>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <ul className="space-y-3">
                  {profile.languages.map((language) => (
                    <li
                      key={language.name}
                      className="flex items-center justify-between gap-4 text-sm border-b border-white/5 pb-3 last:border-0 last:pb-0"
                    >
                      <span className="text-ink/85">{language.name}</span>
                      <span className="font-mono text-[11px] tracking-[0.12em] text-muted text-right">
                        {language.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal className="flex items-center gap-3 mb-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent2 border border-accent/10">
                <Award size={18} />
              </span>
              <h3 className="font-display text-xl font-semibold text-ink">Certifications</h3>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted">
                {obtainedCertifications.length} verified
              </span>
            </Reveal>
            <div className="space-y-5">
              {obtainedCertifications.map((item, i) => (
                <CredentialCard key={item.name} item={item} delay={i * 0.06} />
              ))}
            </div>

            {trainingCourses.length > 0 && (
              <div className="mt-8">
                <Reveal className="flex items-center gap-3 mb-4">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent2 border border-accent/10">
                    <BookOpen size={16} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">Additional training</h3>
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-muted">
                    {trainingCourses.length}
                  </span>
                </Reveal>
                <p className="mb-4 text-sm text-muted leading-relaxed">
                  Courses and training listed for transparency. These are not counted as certifications.
                </p>
                <div className="space-y-5">
                  {trainingCourses.map((item, i) => (
                    <CredentialCard key={item.name} item={item} delay={i * 0.04} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
