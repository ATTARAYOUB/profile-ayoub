import { profile } from "./profile";
import { experience } from "./experience";
import { projects } from "./projects";
import { skillGroups } from "./skills";
import { education } from "./education";
import { obtainedCertifications, trainingCourses } from "./certifications";
import { missions } from "./missions";
import {
  githubForkCount,
  githubPublicRepoCount,
  githubSyncedAt,
  profileStats,
  publicRepoCount,
} from "./stats";

export type ChatSource = {
  title: string;
  href: string;
};

export type KnowledgeChunk = {
  id: string;
  title: string;
  /** Primary portfolio section or source link. */
  href: string;
  keywords: string[];
  /** Full verified context used by the AI. */
  content: string;
  /** Concise verified answer used by the offline fallback. */
  summary: string;
  sources: ChatSource[];
};

export const chatbotWelcomeMessage =
  "Hi! I'm Ayoub's AI assistant. Ask me anything about his experience, projects, skills or background.";

export const suggestedQuestions = [
  "Who is Ayoub?",
  "Tell me about his healthcare technology experience.",
  "What projects has he developed?",
  "What certifications does he have?",
  "What professional missions has he done?",
  "How can I contact him?",
] as const;

const experienceKeywords: Record<string, string[]> = {
  "MHS - Morocco Healthcare Supplier": [
    "mhs",
    "morocco healthcare supplier",
    "healthcare",
    "health tech",
    "sante",
    "hospital",
    "hopital",
    "pharmacy",
    "pharmacie",
    "automation",
    "rowa",
    "bd rowa",
    "pyxis",
    "prolog",
    "conveyor",
    "chu marrakech",
    "marrakech",
    "fes",
    "agadir",
    "hl7",
    "cce",
    "field service",
    "maintenance",
    "biomedical",
    "medical equipment",
    "medication",
    "dispensing",
    "healthcare it",
    "server administration",
    "current",
    "present",
    "mission",
    "intervention",
  ],
  "Medical Expert Sarl": [
    "medical expert",
    "biomedical technician",
    "it manager",
    "responsable informatique",
    "casablanca",
    "sql server",
    "server administration",
    "it support",
    "hardware",
    "software testing",
    "2022",
    "2023",
  ],
  Redbubble: ["redbubble", "coolword", "design", "store", "ecommerce", "founder", "2022"],
  Kiabi: ["kiabi", "sales", "retail", "technical support", "casablanca", "2021", "2022"],
  "METEC DIAGNOSTIC": ["metec", "diagnostic", "intern", "internship", "analyst programmer", "webmaster", "2021"],
  "MARSOUL INSTITUTE": ["marsoul", "institute", "intern", "software analyst", "2020"],
  "REMORQUES EQUIPEMENTS": ["remorques", "equipements", "web developer", "intern", "2020"],
};

const baseExperienceKeywords = [
  "experience",
  "work",
  "career",
  "job",
  "role",
  "position",
  "company",
  "background",
  "history",
  "experience professionnelle",
  "parcours",
  "emploi",
  "poste",
  "mission",
  "missions",
  "intervention",
  "field",
];

const experienceOverviewContent = experience
  .map((item) => `- ${item.role} at ${item.company} (${item.period}; ${item.location})`)
  .join("\n");

const experienceOverviewSummary = `Ayoub's verified experience spans healthcare technology, biomedical and IT support, and software roles. His most recent role is ${experience[0].role} at ${experience[0].company} (${experience[0].period}).`;

const experienceChunks: KnowledgeChunk[] = experience.map((item, index) => {
  const isMhs = item.company.startsWith("MHS");
  const summary = isMhs
    ? `${item.role} at ${item.company} (${item.period}, ${item.location}). ${item.description} His work covers BD Rowa VMAX 160, Pyxis MedStation 3500/ES, Prolog and conveyor systems, preventive and corrective maintenance, field service, and HL7/CCE integration.`
    : `${item.role} at ${item.company} (${item.period}, ${item.location}). ${item.description}`;

  return {
    id: `experience-${index}`,
    title: `${item.role} - ${item.company}`,
    href: "/#experience",
    keywords: [...baseExperienceKeywords, ...(experienceKeywords[item.company] ?? [])],
    content: `${item.role} at ${item.company} (${item.period}; ${item.location}). ${item.description} Responsibilities: ${item.highlights.join(" ")}`,
    summary,
    sources: [{ title: "Experience section", href: "/#experience" }],
  };
});

const missionChunks: KnowledgeChunk[] = missions.map((mission, index) => {
  const title = `Mission - ${mission.city}, ${mission.country}`;
  const statusNote = mission.status === "verified" ? "Verified mission." : "Partially verified mission: some details still need confirmation.";
  return {
    id: `mission-${index}`,
    title,
    href: "/#missions",
    keywords: [
      "mission",
      "missions",
      "field",
      "intervention",
      "site",
      "hospital",
      "facility",
      "rabat",
      "agadir",
      "fes",
      "marrakech",
      mission.city.toLowerCase(),
      ...mission.equipment.flatMap((e) => e.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)),
    ],
    content: `${title}. ${statusNote} Facility: ${mission.facility}. Employer: ${mission.employer}. Period: ${mission.period}. Role: ${mission.role}. Equipment/scope: ${mission.equipment.join("; ")}. Activities: ${mission.activities.join("; ")}. Outcomes: ${mission.outcomes.join("; ")}. Evidence: ${mission.evidence}. ${mission.details}`,
    summary: `${mission.city}: ${mission.facility} (${mission.employer}, ${mission.period}). ${statusNote} ${mission.details}`,
    sources: [{ title: "Missions section", href: "/#missions" }],
  };
});

const projectsOverviewContent = [
  `Ayoub's portfolio highlights ${projects.length} projects:`,
  ...projects.map(
    (project) =>
      `- ${project.title} (${project.category}): ${project.tagline} Stack: ${project.stack.join(", ")}. Repository: ${project.repo}`,
  ),
  "",
  `He has ${publicRepoCount} original public repositories on GitHub (${githubPublicRepoCount} public total; ${githubForkCount} fork excluded). GitHub: ${profile.github}`,
].join("\n");

const projectsOverviewSummary = `Ayoub's portfolio highlights ${projects.length} projects: ${projects.map((project) => project.title).join(", ")}. He has ${publicRepoCount} original public repositories on GitHub (${githubPublicRepoCount} public total; ${githubForkCount} fork excluded). Explore the Projects section or ${profile.github}.`;

const projectChunks: KnowledgeChunk[] = projects.map((project) => ({
  id: `project-${project.slug}`,
  title: `${project.title} - ${project.tagline}`,
  href: "/#projects",
  keywords: [
    "project",
    "projects",
    "portfolio",
    "github",
    "repository",
    "app",
    "built",
    "developed",
    "projet",
    project.slug,
    project.title.toLowerCase(),
    project.category.toLowerCase(),
    ...project.stack.map((item) => item.toLowerCase()),
  ],
  content: `${project.title} (${project.category}). ${project.description} Highlights: ${project.features.join(" ")} Stack: ${project.stack.join(", ")}. Repository: ${project.repo}.`,
  summary: `${project.title} is a ${project.category.toLowerCase()} project. ${project.tagline}. Stack: ${project.stack.join(", ")}.`,
  sources: [
    { title: "Projects section", href: "/#projects" },
    { title: `${project.title} repository`, href: project.repo },
  ],
}));

const skillsContent = skillGroups
  .map((group) => `${group.title}: ${group.items.join(", ")}.`)
  .join("\n");

const educationContent = education
  .map((item) => `- ${item.degree} - ${item.school} (${item.period}, ${item.location}). ${item.details}`)
  .join("\n");

const certificationsContent = obtainedCertifications
  .map((item) => {
    const meta = [item.issued ? `Issued ${item.issued}` : null, item.expires ? `Expires ${item.expires}` : null]
      .filter(Boolean)
      .join(", ");
    const id = item.credentialId ? ` Credential ID: ${item.credentialId}.` : "";
    const url = item.credentialUrl ? ` Credential URL: ${item.credentialUrl}.` : "";
    const level = item.level ? ` Level: ${item.level}.` : "";
    return `- ${item.name} - ${item.issuer}${meta ? ` (${meta})` : ""}.${level}${id}${url} ${item.details}`;
  })
  .join("\n");

const trainingContent = trainingCourses
  .map((item) => {
    const meta = [item.issued ? `Issued ${item.issued}` : null, item.expires ? `Expires ${item.expires}` : null]
      .filter(Boolean)
      .join(", ");
    const id = item.credentialId ? ` Credential ID: ${item.credentialId}.` : "";
    return `- ${item.name} - ${item.issuer}${meta ? ` (${meta})` : ""}.${id} ${item.details}`;
  })
  .join("\n");

const languagesContent = profile.languages
  .map((language) => `${language.name}: ${language.level}`)
  .join(". ");

const statsContent = profileStats
  .map((stat) => `${stat.label}: ${stat.value} (${stat.detail}).`)
  .join(" ");

export const knowledgeChunks: KnowledgeChunk[] = [
  {
    id: "about",
    title: "About Ayoub Attar",
    href: "/#about",
    keywords: ["about", "who", "ayoub", "attar", "profile", "bio", "biography", "background", "summary", "qui", "profil"],
    content: `${profile.name} (${profile.brand}) is a ${profile.title} based in ${profile.location}. ${profile.summary} ${profile.about.join(" ")}`,
    summary: `${profile.name} is a ${profile.title} based in ${profile.location}. ${profile.summary}`,
    sources: [
      { title: "About section", href: "/#about" },
      { title: "LinkedIn", href: profile.linkedin },
    ],
  },
  {
    id: "experience-overview",
    title: "Professional experience overview",
    href: "/#experience",
    keywords: [...baseExperienceKeywords, "roles", "companies", "medical expert", "kiabi", "metec", "marsoul", "remorques"],
    content: `${experienceOverviewSummary}\n${experienceOverviewContent}`,
    summary: experienceOverviewSummary,
    sources: [{ title: "Experience section", href: "/#experience" }],
  },
  ...experienceChunks,
  {
    id: "missions-overview",
    title: "Professional missions and field interventions",
    href: "/#missions",
    keywords: ["mission", "missions", "field", "intervention", "site", "rabat", "agadir", "chu ibn sina", "hospital", "facility", "on-site"],
    content: missions.length
      ? `Verified/declared field missions:\n${missions.map((m) => `- ${m.city}, ${m.country}: ${m.facility} (${m.employer}, ${m.period}, ${m.status}). ${m.details}`).join("\n")}`
      : "No verified Rabat or Agadir mission details have been published yet.",
    summary: missions.length
      ? `Field missions currently published: ${missions.map((m) => `${m.city} (${m.status})`).join(", ")}. Only details supported by records are shown.`
      : "No verified Rabat/Agadir mission details are published yet.",
    sources: [{ title: "Missions section", href: "/#missions" }],
  },
  ...missionChunks,
  {
    id: "projects-overview",
    title: "Projects and repositories",
    href: "/#projects",
    keywords: ["project", "projects", "portfolio", "github", "repository", "repositories", "repos", "built", "developed", "projet", "code"],
    content: projectsOverviewContent,
    summary: projectsOverviewSummary,
    sources: [
      { title: "Projects section", href: "/#projects" },
      { title: "GitHub profile", href: profile.github },
    ],
  },
  ...projectChunks,
  {
    id: "skills",
    title: "Skills and technologies",
    href: "/#skills",
    keywords: ["skill", "skills", "technology", "technologies", "stack", "tools", "tech", "programming", "competence", "competences"],
    content: `Ayoub's technical skills:\n${skillsContent}`,
    summary: `Ayoub works across healthcare systems, programming, data, web, and IT infrastructure. Key areas include ${skillGroups.map((g) => g.title).join(", ")}.`,
    sources: [{ title: "Skills section", href: "/#skills" }],
  },
  {
    id: "education",
    title: "Education",
    href: "/#education",
    keywords: ["education", "study", "studies", "degree", "diploma", "school", "university", "formation", "etudes", "ista", "ntic"],
    content: `Education:\n${educationContent}`,
    summary: education.map((item) => `${item.degree} at ${item.school} (${item.period})`).join(". "),
    sources: [{ title: "Education section", href: "/#education" }],
  },
  {
    id: "certifications",
    title: "Certifications and credentials",
    href: "/#education",
    keywords: ["certification", "certifications", "certificate", "certificat", "credential", "license", "tcf", "french", "english", "python", "scrum", "ibm", "linkedin", "udemy", "wall street"],
    content: `Verified certifications (${obtainedCertifications.length}):\n${certificationsContent}\n\nAdditional training / courses (not counted as certifications):\n${trainingContent || "- None listed."}`,
    summary: `Ayoub has ${obtainedCertifications.length} verified certifications: ${obtainedCertifications.map((item) => `${item.name}${item.level ? ` (${item.level})` : ""}`).join("; ")}. Additional training is listed separately and not counted as certifications.`,
    sources: [{ title: "Education section", href: "/#education" }, { title: "LinkedIn", href: profile.linkedin }],
  },
  {
    id: "languages",
    title: "Languages",
    href: "/#education",
    keywords: ["language", "languages", "langue", "arabic", "french", "english", "arabe", "francais", "anglais", "b1", "native"],
    content: `Languages: ${languagesContent}.`,
    summary: `Ayoub speaks ${languagesContent}.`,
    sources: [{ title: "Education section", href: "/#education" }],
  },
  {
    id: "contact",
    title: "Contact and profiles",
    href: "/#contact",
    keywords: ["contact", "email", "mail", "phone", "telephone", "linkedin", "github", "reach", "hire", "contacter", "message"],
    content: `Contact Ayoub: Email ${profile.email}. Phone ${profile.phone}. Location ${profile.location}. LinkedIn ${profile.linkedin}. GitHub ${profile.github}. Portfolio ${profile.portfolio}. Availability: ${profile.availability}.`,
    summary: `You can contact Ayoub at ${profile.email} or ${profile.phone}. LinkedIn: ${profile.linkedin}. GitHub: ${profile.github}. Based in ${profile.location}.`,
    sources: [
      { title: "Contact section", href: "/#contact" },
      { title: "LinkedIn", href: profile.linkedin },
      { title: "GitHub", href: profile.github },
    ],
  },
  {
    id: "stats",
    title: "Quick facts",
    href: "/#about",
    keywords: ["stats", "numbers", "years", "repositories", "repos", "count", "how many", "combien", "facts"],
    content: `Quick facts (sourced from portfolio data/GitHub snapshot ${githubSyncedAt}): ${statsContent} GitHub public repositories total: ${githubPublicRepoCount}. Forks excluded from original repo count: ${githubForkCount}.`,
    summary: `Quick facts: ${profileStats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(", ")}.`,
    sources: [
      { title: "About section", href: "/#about" },
      { title: "GitHub profile", href: profile.github },
    ],
  },
];
