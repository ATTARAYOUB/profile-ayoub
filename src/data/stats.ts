import { profile } from "./profile";
import { obtainedCertifications } from "./certifications";
import githubSnapshot from "./github-repos.json";

export type ProfileStat = {
  value: string;
  label: string;
  detail: string;
};

/**
 * Earliest verified healthcare-technology role:
 * Medical Expert Sarl — Biomedical Technician / IT Manager, Jun 2022.
 * Source: LinkedIn experience entry (Jun 2022 — Feb 2023).
 */
export const healthcareStart = {
  year: 2022,
  /** JavaScript months are zero-based: 5 = June. */
  monthIndex: 5,
  label: "Jun 2022",
} as const;

/** Full years completed between a start month and `now`. */
export function completedYearsSince(
  year: number,
  monthIndex: number,
  now: Date = new Date(),
): number {
  let years = now.getUTCFullYear() - year;
  if (now.getUTCMonth() < monthIndex) years -= 1;
  return Math.max(0, years);
}

export const healthcareYears = completedYearsSince(
  healthcareStart.year,
  healthcareStart.monthIndex,
);

/** Displayed in the Experience sidebar; derived from the same calculation. */
export const healthcareTenureLabel = `${healthcareYears}+ years`;

const repos = githubSnapshot.repos;
export const githubPublicRepoCount = repos.length;
export const githubForkCount = repos.filter((repo) => repo.fork).length;
export const githubArchivedCount = repos.filter((repo) => !repo.fork && repo.archived).length;
export const githubSyncedAt = githubSnapshot.syncedAt;

/**
 * Public repositories that are original work (forks and archived repos
 * excluded). Derived from a snapshot refreshed from the GitHub REST API.
 */
export const publicRepoCount = githubPublicRepoCount - githubForkCount - githubArchivedCount;

/** Only genuine, documented certifications — training courses are excluded. */
export const certificationCount = obtainedCertifications.length;

export const languageCount = profile.languages.length;
export const languageNames = profile.languages.map((language) => language.name);

/** Short language levels, e.g. "Native", "B1". */
export const languageSummary = profile.languages
  .map((language) => `${language.name} (${language.level.split(/[\s/]+/)[0]})`)
  .join(", ");

export const profileStats: ProfileStat[] = [
  {
    value: `${healthcareYears}+`,
    label: "Years in healthcare technology",
    detail: `Since ${healthcareStart.label}`,
  },
  {
    value: String(publicRepoCount),
    label: "Public repositories",
    detail: `${githubPublicRepoCount} public · ${githubForkCount} fork excluded`,
  },
  {
    value: String(certificationCount),
    label: "Certifications",
    detail: "Documented credentials",
  },
  {
    value: String(languageCount),
    label: "Languages spoken",
    detail: languageNames.join(" · "),
  },
];
