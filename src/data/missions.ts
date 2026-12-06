export type MissionStatus = "verified" | "partially-verified";

export type Mission = {
  city: string;
  country: string;
  facility: string;
  employer: string;
  period: string;
  role: string;
  equipment: string[];
  activities: string[];
  outcomes: string[];
  status: MissionStatus;
  evidence: string;
  details: string;
};

/**
 * Professional missions / field interventions.
 *
 * Entries below are based on user-provided mission details and marked
 * partially verified until confirmed against LinkedIn/project records.
 * No dates or undocumented outcomes are invented.
 */
export const missions: Mission[] = [
  {
    city: "Rabat",
    country: "Morocco",
    facility: "CHU Ibn Sina",
    employer: "MHS — Morocco Healthcare Supplier",
    period: "Dates to be confirmed",
    role: "Healthcare Automation / Field Installation & Commissioning (role title to be confirmed)",
    equipment: [
      "2 × BD Rowa VMAX 160 (15-meter systems)",
      "1 × BD Rowa VMAX 160 (4-meter system, cold-room environment)",
      "3 × EasyLoad automated medication loading systems",
      "90+ meters of automated conveyor infrastructure",
    ],
    activities: [
      "Contributed to installation, configuration, testing, and commissioning of a large-scale robotic medication automation system.",
      "Mechanical installation and alignment.",
      "Configuration, parameterization, and calibration.",
      "Functional testing and commissioning.",
      "Integration of robotic systems and conveyor infrastructure.",
      "Troubleshooting and operational verification.",
    ],
    outcomes: [
      "Commissioning and operational verification activities reported by user; formal acceptance documentation to be confirmed.",
    ],
    status: "partially-verified",
    evidence:
      "User-provided mission details. To be confirmed against LinkedIn/project records.",
    details:
      "Major healthcare automation project at CHU Ibn Sina (Rabat) involving BD Rowa VMAX 160 robotic medication automation systems, EasyLoad units, and over 90 meters of conveyor infrastructure.",
  },
  {
    city: "Agadir",
    country: "Morocco",
    facility: "Healthcare deployment site (facility/client to be confirmed)",
    employer: "MHS — Morocco Healthcare Supplier",
    period: "Dates to be confirmed",
    role: "Field Deployment & Installation (role title to be confirmed)",
    equipment: [
      "171 × BD Pyxis MedStation units",
    ],
    activities: [
      "Dispatching and deployment of 171 Pyxis MedStation units.",
      "On-site installation and equipment setup.",
      "Technical preparation and coordination.",
      "Support for deployment operations.",
    ],
    outcomes: [
      "Deployment activities reported by user; project outcome documentation to be confirmed.",
    ],
    status: "partially-verified",
    evidence:
      "User-provided mission details. LinkedIn MHS experience also confirms Agadir field-service interventions at city level; project-specific records to be confirmed.",
    details:
      "Large-scale BD Pyxis MedStation deployment in Agadir involving 171 stations. Exact facility/client and dates to be confirmed.",
  },
  {
    city: "Bouida & Chafarni",
    country: "Morocco",
    facility: "Bouida and Chafarni health centres",
    employer: "MHS — Morocco Healthcare Supplier",
    period: "Dates to be confirmed",
    role: "Field Installation & Technical Support (role title to be confirmed)",
    equipment: [
      "BD Pyxis MedStation systems",
    ],
    activities: [
      "Installation of BD Pyxis MedStation systems at two healthcare centres: Bouida and Chafarni.",
      "Equipment setup and technical preparation.",
      "On-site installation coordination.",
      "Operational readiness checks.",
    ],
    outcomes: [
      "Operational readiness checks reported by user; acceptance evidence to be confirmed.",
    ],
    status: "partially-verified",
    evidence:
      "User-provided mission details; exact locations, dates, and acceptance records to be confirmed.",
    details:
      "BD Pyxis MedStation installation mission at Bouida and Chafarni health centres. Exact locations and dates to be confirmed.",
  },
];
