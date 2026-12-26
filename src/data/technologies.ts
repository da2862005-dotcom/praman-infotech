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
