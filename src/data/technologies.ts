export type TechLogoKey =
  | "html"
  | "css"
  | "javascript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "express"
  | "python"
  | "mongodb"
  | "postgresql"
  | "mysql"
  | "figma"
  | "photoshop"
  | "github"
  | "vercel"
  | "netlify"
  | "render"
  | "cloudflare"
  | "framer"
  | "cloud";

export interface TechItem {
  name: string;
  key: TechLogoKey;
}

export interface TechCategory {
  id: string;
  title: string;
  items: TechItem[];
}

export const TECHNOLOGY_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    items: [
      { name: "HTML", key: "html" },
      { name: "CSS", key: "css" },
      { name: "JavaScript", key: "javascript" },
      { name: "React", key: "react" },
      { name: "Next.js", key: "nextjs" },
      { name: "Tailwind CSS", key: "tailwind" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    items: [
      { name: "Node.js", key: "nodejs" },
      { name: "Express.js", key: "express" },
      { name: "Python", key: "python" },
    ],
  },
  {
    id: "database",
    title: "Database",
    items: [
      { name: "MongoDB", key: "mongodb" },
      { name: "PostgreSQL", key: "postgresql" },
      { name: "MySQL", key: "mysql" },
    ],
  },
  {
    id: "design",
    title: "Design",
    items: [
      { name: "Figma", key: "figma" },
      { name: "Adobe Photoshop", key: "photoshop" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    items: [
      { name: "GitHub", key: "github" },
      { name: "Vercel", key: "vercel" },
      { name: "Netlify", key: "netlify" },
    ],
  },
];

export const FEATURED_TECHNOLOGIES: TechItem[] = [
  { name: "React", key: "react" },
  { name: "Next.js", key: "nextjs" },
  { name: "Tailwind CSS", key: "tailwind" },
  { name: "Node.js", key: "nodejs" },
  { name: "Python", key: "python" },
  { name: "PostgreSQL", key: "postgresql" },
  { name: "MongoDB", key: "mongodb" },
  { name: "Figma", key: "figma" },
  { name: "GitHub", key: "github" },
  { name: "Vercel", key: "vercel" },
];

export interface EcosystemItem {
  name: string;
  key: TechLogoKey;
  /** Visual hierarchy inside floating showcase displays */
  tier: "primary" | "secondary";
}

export interface EcosystemCategory {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  items: EcosystemItem[];
}

export const ECOSYSTEM_CATEGORIES: EcosystemCategory[] = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend",
    shortLabel: "Frontend",
    summary:
      "Fast, responsive interfaces engineered with modern component systems and semantic web foundations.",
    items: [
      { name: "HTML", key: "html", tier: "secondary" },
      { name: "CSS", key: "css", tier: "secondary" },
      { name: "JavaScript", key: "javascript", tier: "primary" },
      { name: "React", key: "react", tier: "primary" },
      { name: "Next.js", key: "nextjs", tier: "primary" },
      { name: "Tailwind CSS", key: "tailwind", tier: "primary" },
    ],
  },
  {
    id: "backend",
    number: "02",
    title: "Backend",
    shortLabel: "Backend",
    summary:
      "Dependable APIs, server logic, and structured integrations built for speed and long-term maintainability.",
    items: [
      { name: "Node.js", key: "nodejs", tier: "primary" },
      { name: "Express.js", key: "express", tier: "secondary" },
      { name: "Python", key: "python", tier: "primary" },
    ],
  },
  {
    id: "database",
    number: "03",
    title: "Database",
    shortLabel: "Database",
    summary:
      "Flexible document stores and relational schemas matched cleanly to how your product models data.",
    items: [
      { name: "MongoDB", key: "mongodb", tier: "primary" },
      { name: "PostgreSQL", key: "postgresql", tier: "primary" },
    ],
  },
  {
    id: "cloud",
    number: "04",
    title: "Cloud & Deployment",
    shortLabel: "Cloud",
    summary:
      "Edge-ready hosting, global routing, SSL security, and frictionless production deployment workflows.",
    items: [
      { name: "Vercel", key: "vercel", tier: "primary" },
      { name: "Netlify", key: "netlify", tier: "secondary" },
      { name: "Render", key: "render", tier: "secondary" },
      { name: "Cloudflare", key: "cloudflare", tier: "primary" },
    ],
  },
  {
    id: "design",
    number: "05",
    title: "UI/UX Design",
    shortLabel: "Design",
    summary:
      "Collaborative design systems and interactive prototypes refined before a single line of production code ships.",
    items: [
      { name: "Figma", key: "figma", tier: "primary" },
      { name: "Framer", key: "framer", tier: "primary" },
    ],
  },
];
