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
    company: "spacex super intelligence",
    location: "nyc",
    period: "2026 - present",
    description:
      "building ai-powered products from the ground up with autonomous systems and applied ml.",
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
      "building ai-powered developer tools for code intelligence and context-aware completions.",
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
    period: "2025 - present",
    description:
      "built git workflow tooling for stacked diffs and pr management, now integrating it into cursor.",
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
      "led design and implementation of the desktop app's agent debug menu system for faster issue diagnosis.",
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
      "contributed to ml model serving infrastructure for sql server, helping cut inference latency by 15%.",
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
      "automated the cleanup of 56,000 stale sharepoint online database records with python and azure functions.",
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
      "developed a path planning algorithm for boston dynamics' spot robot and co-authored a paper on the results.",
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
      "built an mvp react app that teaches underprivileged groups personalized career skills.",
    technologies: [
      { name: "react", iconType: "code" },
      { name: "javascript", iconType: "code" },
      { name: "firebase", iconType: "database" },
      { name: "css", iconType: "code" },
    ],
  },
];
