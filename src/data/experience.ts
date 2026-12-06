export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Medical Unit Maintenance Manager",
    company: "MHS — Morocco Healthcare Supplier",
    period: "Feb 2023 — Present",
    location: "Marrakech, Morocco",
    description:
      "Responsible for healthcare technology maintenance and technical support at CHU Marrakech and across hospital pharmacy automation and medication management systems.",
    highlights: [
      "Maintain and troubleshoot BD Rowa VMAX 160 pharmacy automation systems.",
      "Support Pyxis MedStation 3500 and ES medication dispensing systems.",
      "Maintain Prolog and conveyor systems in automated hospital pharmacies.",
      "Carry out preventive and corrective maintenance: diagnostics, calibration, troubleshooting, and fault resolution.",
      "Deliver field service interventions across healthcare facilities in Fès, Marrakech, and Agadir.",
      "Provide healthcare IT support, server administration, and HL7/CCE integration-related activities.",
      "Support equipment reliability, clinical users, and hospital technology operations.",
    ],
  },
  {
    role: "Biomedical Technician / IT Manager",
    company: "Medical Expert Sarl",
    period: "Jun 2022 — Feb 2023",
    location: "Casablanca-Settat, Morocco",
    description:
      "Maintained medical and IT equipment while managing the company's IT infrastructure and providing hands-on technical support.",
    highlights: [
      "Maintained and repaired medical and IT equipment, including computers, servers, and printers.",
      "Provided technical support and troubleshooting to employees, resolving hardware and software issues.",
      "Tested and supported software applications against organizational requirements.",
      "Managed IT infrastructure, including Microsoft SQL Server and server administration.",
      "Implemented equipment usage best practices to improve operational efficiency.",
    ],
  },
  {
    role: "Founder — CoolWord Store",
    company: "Redbubble",
    period: "Mar 2022 — Jun 2022",
    location: "Morocco",
    description:
      "Founded and managed CoolWord, a creative design store on Redbubble, showcasing and selling original designs.",
    highlights: [
      "Created and published original design products for an online marketplace.",
      "Managed the store's product catalogue and creative direction.",
    ],
  },
  {
    role: "Sales Advisor",
    company: "Kiabi",
    period: "Aug 2021 — Apr 2022",
    location: "Ain Sebaa, Casablanca",
    description:
      "Combined customer-facing sales with hands-on technical support, resolving computer issues and assisting store operations.",
    highlights: [
      "Provided technical troubleshooting for in-store systems.",
      "Advised customers and supported sales operations.",
      "Balanced service quality with practical problem-solving.",
    ],
  },
  {
    role: "Analyst-Programmer / Webmaster (Intern)",
    company: "METEC DIAGNOSTIC",
    period: "Jan 2021 — Mar 2021",
    location: "Morocco",
    description:
      "Internship focused on software analysis, programming, and web responsibilities within a diagnostics company.",
    highlights: [
      "Contributed to software and web-related tasks.",
      "Worked as a software referent supporting internal needs.",
      "Applied development skills in a professional setting.",
    ],
  },
  {
    role: "Software Analyst-Programmer (Intern)",
    company: "MARSOUL INSTITUTE",
    period: "Jun 2020 — Dec 2020",
    location: "Morocco",
    description:
      "Software analysis and programming internship, building practical experience in application development.",
    highlights: [
      "Participated in software analysis and development tasks.",
      "Strengthened programming fundamentals through real projects.",
    ],
  },
  {
    role: "Web Developer (Intern)",
    company: "REMORQUES EQUIPEMENTS",
    period: "Jan 2020 — Mar 2020",
    location: "Morocco",
    description:
      "Web development internship focused on building and supporting web presence for the company.",
    highlights: [
      "Worked on web development tasks and site support.",
      "Gained early professional experience in front-end delivery.",
    ],
  },
];
