export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    description: "Languages used across backend, frontend, and scripting work.",
    items: ["Python", "Java", "JavaScript"],
  },
  {
    title: "Frontend Development",
    description: "Clear, responsive interfaces built for real users.",
    items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design", "Tkinter UI"],
  },
  {
    title: "Backend Development",
    description: "Application logic, data flows, and dependable server-side foundations.",
    items: ["Python", "Django", "Java", "Node.js", "Express", "REST APIs"],
  },
  {
    title: "Databases",
    description: "Structured data modeling and practical persistence.",
    items: ["MySQL", "SQLite", "Microsoft SQL Server", "SQL", "Database Design"],
  },
  {
    title: "Healthcare IT",
    description: "Hospital systems, integration, and clinical technology support.",
    items: [
      "HL7 / CCE Integration",
      "Healthcare Technology Integration",
      "Field Service",
      "IT Support",
      "Preventive Maintenance",
      "Equipment Installation & Commissioning",
      "Configuration & Parameterization",
      "Calibration & Troubleshooting",
    ],
  },
  {
    title: "Medical Technology",
    description: "Hands-on maintenance and support for pharmacy automation and medical systems.",
    items: [
      "BD Rowa VMAX 160",
      "Pyxis MedStation 3500 / ES",
      "BD Pyxis MedStation",
      "EasyLoad",
      "Prolog & Conveyor Systems",
      "Automated Conveyor Systems",
      "Biomedical Equipment",
    ],
  },
  {
    title: "Infrastructure & DevOps",
    description: "IT infrastructure, server administration, and automation workflows.",
    items: [
      "Server Administration",
      "System Troubleshooting",
      "Automation",
      "Networking Basics",
      "Technical Documentation",
      "Git",
      "GitHub",
      "Linux/Windows",
    ],
  },
  {
    title: "Tools & Technologies",
    description: "The everyday toolkit for building, versioning, and shipping.",
    items: ["VS Code", "npm", "Vite"],
  },
];