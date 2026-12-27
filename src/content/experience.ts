export type TechIconType = "code" | "database" | "server" | "globe";

export type Technology = {
  name: string;
  iconType: TechIconType;
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  icon?: string;
  technologies: Technology[];
};

export const experiences: Experience[] = [
  {
    role: "software engineer",
    company: "spacexsi",
    location: "nyc",
    period: "2026 - present",
    description:
      "building delightful ai coding products.",
    technologies: [
      { name: "typescript", iconType: "code" },
      { name: "python", iconType: "code" },
      { name: "ml", iconType: "code" },
    ],
  },
  {
    role: "software engineer",
    company: "cursor",
    location: "nyc",
    period: "2025 - present",
    description:
      "working on agentic outer loop.",
    technologies: [
      { name: "typescript", iconType: "code" },
      { name: "python", iconType: "code" },
      { name: "react", iconType: "code" },
    ],
  },
  {
    role: "software engineer",
    company: "graphite",
    location: "nyc",
    period: "2025 - 2026",
    description:
      "built git workflow platform infrastructure.",
    technologies: [
      { name: "typescript", iconType: "code" },
      { name: "python", iconType: "code" },
    ],
  },
  {
    role: "software engineer intern",
    company: "figma",
    location: "nyc",
    period: "2024",
    description:
      "desktop and mobile product work.",
    technologies: [
      { name: "typescript", iconType: "code" },
      { name: "react", iconType: "code" },
      { name: "electron", iconType: "code" },
      { name: "javascript", iconType: "code" },
    ],
  },
  {
    role: "software engineer intern",
    company: "microsoft",
    location: "nyc",
    period: "2024",
    description:
      "cut sql inference latency 15%.",
    technologies: [
      { name: "python", iconType: "code" },
      { name: "azure", iconType: "server" },
      { name: "sql", iconType: "database" },
      { name: "ml", iconType: "code" },
    ],
  },
  {
    role: "software engineer intern",
    company: "microsoft",
    location: "seattle",
    period: "2023",
    description:
      "automated sharepoint database cleanup.",
    technologies: [
      { name: "python", iconType: "code" },
      { name: "azure", iconType: "server" },
      { name: "t-sql", iconType: "database" },
      { name: "sharepoint", iconType: "server" },
    ],
  },
  {
    role: "autonomous robotics researcher",
    company: "texas robotics",
    icon: "texas",
    location: "austin",
    period: "2022-2023",
    description:
      "path planning for spot robot.",
    technologies: [
      { name: "python", iconType: "code" },
      { name: "ros", iconType: "code" },
      { name: "opencv", iconType: "code" },
      { name: "reinforcement learning", iconType: "code" },
    ],
  },
  {
    role: "software engineer intern",
    company: "microsoft",
    location: "san francisco",
    period: "2022",
    description:
      "built career skills learning app.",
    technologies: [
      { name: "react", iconType: "code" },
      { name: "javascript", iconType: "code" },
      { name: "firebase", iconType: "database" },
      { name: "css", iconType: "code" },
    ],
  },
];
