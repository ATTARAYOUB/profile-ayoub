export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  category: "Web" | "Desktop" | "Full-Stack";
  repo: string;
  image: string;
  imageAlt: string;
  highlight?: boolean;
};

export const projects: Project[] = [
  {
    slug: "passmanager",
    title: "PassManager",
    tagline: "Encrypted password vault built with Django.",
    description:
      "A Django-based password manager designed to store and organize credentials securely with encryption and a clean, responsive interface.",
    problem:
      "Managing passwords across services is error-prone and insecure without a dedicated, encrypted vault.",
    features: [
      "Fernet-based encryption for stored credentials",
      "User-isolated data with authentication",
      "Category organization and quick search",
      "Password generator and copy-to-clipboard actions",
    ],
    stack: ["Python", "Django", "Bootstrap", "SQLite", "Cryptography"],
    category: "Full-Stack",
    repo: "https://github.com/ATTARAYOUB/PassManager-",
    image: "/assets/projects/passmanager.svg",
    imageAlt: "PassManager project illustration showing a secure vault interface",
    highlight: true,
  },
  {
    slug: "gestion-bancaire",
    title: "Gestion Bancaire",
    tagline: "Desktop banking management system in Java.",
    description:
      "A Java Swing desktop application for managing clients, bank accounts, and transactions with a MySQL-backed MVC architecture.",
    problem:
      "Small banking workflows need a reliable way to manage clients, accounts, and money movements with validation and persistence.",
    features: [
      "Client, account, and transaction management",
      "Deposit, withdrawal, and transfer operations",
      "Balance validation and transaction history",
      "Structured MVC architecture with DAO layer",
    ],
    stack: ["Java", "Swing", "MySQL", "MVC", "JDBC"],
    category: "Desktop",
    repo: "https://github.com/ATTARAYOUB/Gestion-Bancaire",
    image: "/assets/projects/gestion-bancaire.svg",
    imageAlt: "Gestion Bancaire project illustration showing a banking dashboard",
    highlight: true,
  },
  {
    slug: "gestion-etudiants",
    title: "Gestion Etudiants",
    tagline: "Student records management desktop app.",
    description:
      "A Python/Tkinter desktop application for managing student records with MySQL storage, search, exports, and print support.",
    problem:
      "Educational staff need a simple, reliable way to manage student records without manual spreadsheets.",
    features: [
      "Full CRUD for student records",
      "Search, filtering, and sortable views",
      "Dashboard statistics and status indicators",
      "CSV/JSON export and print-ready output",
    ],
    stack: ["Python", "Tkinter", "MySQL", "CRUD"],
    category: "Desktop",
    repo: "https://github.com/ATTARAYOUB/Gestion_Etudiants",
    image: "/assets/projects/gestion-etudiants.svg",
    imageAlt: "Gestion Etudiants project illustration showing student records",
    highlight: true,
  },
  {
    slug: "postwall",
    title: "PostWall",
    tagline: "Interactive sticky-note wall web app.",
    description:
      "A collaborative Post-it wall built with Node.js, Express, and SQLite, featuring reactions, comments, and real-time-feeling interactions.",
    problem:
      "Teams need a lightweight space to capture ideas, feedback, and quick notes in a visual way.",
    features: [
      "Create, like, and manage post-it notes",
      "Comments and emoji reactions",
      "Pinning, views counter, and filters",
      "Dark mode and persistent SQLite storage",
    ],
    stack: ["Node.js", "Express", "SQLite", "JavaScript", "CSS"],
    category: "Web",
    repo: "https://github.com/ATTARAYOUB/PostWall",
    image: "/assets/projects/postwall.svg",
    imageAlt: "PostWall project illustration showing colorful sticky notes",
  },
  {
    slug: "tp09-inscription",
    title: "TP09 Inscription Etudiants",
    tagline: "Student registration app with Tkinter & SQLite.",
    description:
      "A Python application for student registration and login, combining a Tkinter GUI with a SQLite database for a practical academic workflow.",
    problem:
      "A simple registration flow needs a clear interface and reliable local data storage.",
    features: [
      "Tkinter-based graphical interface",
      "Student login and registration flow",
      "SQLite-backed data persistence",
      "Input validation and error feedback",
    ],
    stack: ["Python", "Tkinter", "SQLite"],
    category: "Desktop",
    repo: "https://github.com/ATTARAYOUB/TP09_InscriptionEtudiants",
    image: "/assets/projects/tp09.svg",
    imageAlt: "TP09 Inscription Etudiants project illustration showing a form interface",
  },
  {
    slug: "hl7-inspector",
    title: "HL7 Inspector",
    tagline: "HL7 v2 inspector, validator, and converter.",
    description:
      "A FastAPI-based toolkit for inspecting, validating, and converting HL7 v2 healthcare messages. Built to support healthcare integration and system interoperability work.",
    problem:
      "Healthcare systems exchange HL7 v2 messages that must be inspected, validated, and converted during integration, testing, and troubleshooting.",
    features: [
      "Inspect HL7 v2 message structure and segments",
      "Validate message types and trigger events",
      "Convert messages between formats",
      "FastAPI-backed API with clear endpoints",
    ],
    stack: ["FastAPI", "Python", "HL7 v2", "Healthcare Integration"],
    category: "Web",
    repo: "https://github.com/ATTARAYOUB/hl7-inspector",
    image: "/assets/projects/hl7-inspector.svg",
    imageAlt: "HL7 Inspector project illustration showing a healthcare message validation interface",
    highlight: true,
  },
];
