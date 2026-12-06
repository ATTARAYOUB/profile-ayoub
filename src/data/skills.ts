export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Healthcare Technology",
    description: "Hands-on maintenance and support for hospital pharmacy automation and medical systems.",
    items: [
      "BD Rowa VMAX 160",
      "Pyxis MedStation 3500 / ES",
      "BD Pyxis MedStation",
      "EasyLoad",
      "Prolog & Conveyor Systems",
      "Automated Conveyor Systems",
      "HL7 / CCE Integration",
      "Biomedical Equipment",
      "Preventive Maintenance",
      "Equipment Installation & Commissioning",
      "Configuration & Parameterization",
      "Calibration & Troubleshooting",
      "Healthcare Technology Integration",
      "Field Service",
    ],
  },
  {
    title: "Frontend",
    description: "Interfaces that are clear, responsive, and built for real users.",
    items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design", "Tkinter UI"],
  },
  {
    title: "Backend & Software",
    description: "Application logic, data flows, and dependable server-side foundations.",
    items: ["Python", "Django", "Java", "Node.js", "Express", "REST APIs"],
  },
  {
    title: "Databases",
    description: "Structured data modeling and practical persistence.",
    items: ["MySQL", "SQLite", "Microsoft SQL Server", "Database Design", "SQL"],
  },
  {
    title: "Tools & Workflow",
    description: "The everyday toolkit for building, versioning, and shipping.",
    items: ["Git", "GitHub", "VS Code", "npm", "Linux/Windows", "Vite"],
  },
  {
    title: "IT & Automation",
    description: "Hands-on technical support and process-minded problem solving.",
    items: [
      "IT Support",
      "Server Administration",
      "System Troubleshooting",
      "Automation",
      "Technical Documentation",
      "Networking Basics",
    ],
  },
];
