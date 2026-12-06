export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  location: string;
  details: string;
};

export const education: EducationItem[] = [
  {
    degree: "Licence Professionnelle — Ingénierie Logicielle et Systèmes d'Information (ILSI)",
    school: "Université Ibn Tofaïl — Kénitra",
    period: "2025 — 2026",
    location: "Kénitra, Morocco",
    details:
      "Professional bachelor's-level programme covering software engineering, information systems, Java/JEE, web development, databases, cloud, and software architecture.",
  },
  {
    degree: "Specialized Technician Diploma in Computer Development",
    school: "ISTA NTIC 2 (OFPPT)",
    period: "2018 — 2020",
    location: "Casablanca, Morocco",
    details:
      "Formal training in software development, programming fundamentals, databases, and information systems at the Institute of New Information and Communication Technologies.",
  },
  {
    degree: "Baccalaureate in Experimental Sciences (SVT)",
    school: "Lycée Mohammed VI",
    period: "2017 — 2018",
    location: "Morocco",
    details: "Secondary education with a focus on experimental sciences.",
  },
];
