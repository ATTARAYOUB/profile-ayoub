export type CertificationKind = "certification" | "course";

export type CertificationSource = "LinkedIn" | "Portfolio record";

export type CertificationItem = {
  name: string;
  issuer: string;
  /** Month/year shown on the source profile. Omitted when not published. */
  issued?: string;
  /** Expiration shown on the source profile. Omitted when not published. */
  expires?: string;
  credentialId?: string;
  credentialUrl?: string;
  level?: string;
  kind: CertificationKind;
  source: CertificationSource;
  details: string;
};

/**
 * Central certification register.
 *
 * LinkedIn is the primary source for professional credentials. Courses and
 * training activities are kept here for transparency but are excluded from
 * the certification statistic. No dates, issuers, credential IDs, or links
 * are inferred when the source does not publish them.
 */
export const certifications: CertificationItem[] = [
  {
    name: "Python Development Professional Certification",
    issuer: "Institute of Management, Technology and Finance",
    issued: "Dec 2025",
    credentialId: "8244129795AA",
    kind: "certification",
    source: "LinkedIn",
    details:
      "Professional Python development certification listed on LinkedIn. No expiration date is published.",
  },
  {
    name: "Scrum Foundation Professional Certificate (SFPC) - (English)",
    issuer: "CertiProf International",
    issued: "Jan 2021",
    expires: "Jan 2021",
    kind: "certification",
    source: "LinkedIn",
    details:
      "Scrum Foundation Professional Certificate in English. LinkedIn lists an expiration of Jan 2021.",
  },
  {
    name: "Certificate of English Level 8",
    issuer: "Wall Street English",
    issued: "Jan 2020",
    expires: "Jan 2020",
    kind: "certification",
    source: "LinkedIn",
    details:
      "English proficiency certificate at Level 8. LinkedIn lists an expiration of Jan 2020.",
  },
  {
    name: "TCF TP - French Language Proficiency",
    issuer: "TCF Tout Public",
    level: "B1",
    kind: "certification",
    source: "Portfolio record",
    details:
      "Certified B1 level in French. Examination date, score, certificate number, and issuing centre are not published.",
  },

  {
    name: "What is Data Science?",
    issuer: "IBM",
    issued: "Jan 2024",
    credentialId: "ZNJTGGJL7PLD",
    kind: "course",
    source: "LinkedIn",
    details:
      "Introductory IBM data science training. Recorded as training, not a professional certification.",
  },
  {
    name: "Jira Project Management",
    issuer: "Great Learning",
    issued: "Mar 2024",
    expires: "Mar 2024",
    kind: "course",
    source: "LinkedIn",
    details:
      "Jira project management training. Recorded as training, not a professional certification.",
  },
  {
    name: "Deep Learning Preparation Course in Arabic - Part 1: Python",
    issuer: "Udemy",
    issued: "Jan 2020",
    expires: "Jan 2020",
    kind: "course",
    source: "LinkedIn",
    details:
      "Python preparation course for deep learning, delivered in Arabic. Recorded as training, not a professional certification.",
  },
  {
    name: "JavaScript",
    issuer: "Udemy",
    issued: "Jan 2020",
    expires: "Jan 2020",
    kind: "course",
    source: "LinkedIn",
    details:
      "JavaScript training course. Recorded as training, not a professional certification.",
  },
  {
    name: "MTA: Introduction to Programming Using HTML and CSS",
    issuer: "Udemy",
    issued: "Jan 2020",
    expires: "Jan 2020",
    kind: "course",
    source: "LinkedIn",
    details:
      "HTML and CSS programming training. Recorded as training, not a professional certification.",
  },
  {
    name: "Introduction to Career Skills in Software Development",
    issuer: "LinkedIn",
    kind: "course",
    source: "LinkedIn",
    details:
      "LinkedIn Learning course on career skills in software development. Recorded as training, not a professional certification.",
  },
  {
    name: "Building Websites: HTML5, CSS3, Bootstrap, JavaScript, jQuery",
    issuer: "Udemy",
    issued: "2017 - 2018",
    kind: "course",
    source: "Portfolio record",
    details:
      "Practical web development training covering core front-end technologies. Recorded as training, not a professional certification.",
  },
];

/** Genuine, documented credentials - counted in the profile statistics. */
export const obtainedCertifications = certifications.filter(
  (item) => item.kind === "certification",
);

/** Courses and training - displayed, but not counted as certifications. */
export const trainingCourses = certifications.filter((item) => item.kind === "course");
