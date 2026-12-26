export type ServiceIconKey =
  | "globe"
  | "layers"
  | "penTool"
  | "megaphone"
  | "search"
  | "cpu";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  icon: ServiceIconKey;
  capabilities: string[];
  queryValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    shortDescription: "Modern, responsive and fast websites for your business.",
    icon: "globe",
    capabilities: ["Responsive Design", "Performance First", "SEO-Ready Structure"],
    queryValue: "Website Development",
  },
  {
    id: "web-application-development",
    number: "02",
    title: "Web Application Development",
    shortDescription: "Powerful web applications built around your needs.",
    icon: "layers",
    capabilities: ["Custom Architecture", "API Integration", "Scalable Databases"],
    queryValue: "Web Application Development",
  },
  {
    id: "ui-ux-design",
    number: "03",
    title: "UI/UX Design",
    shortDescription: "Simple, attractive and user-friendly digital experiences.",
    icon: "penTool",
    capabilities: ["Wireframing & Flows", "Interface Systems", "Interactive Prototypes"],
    queryValue: "UI/UX Design",
  },
  {
    id: "digital-marketing",
    number: "04",
    title: "Digital Marketing",
    shortDescription: "Helping your business reach more people online.",
    icon: "megaphone",
    capabilities: ["Campaign Strategy", "Content Direction", "Audience Growth"],
    queryValue: "Digital Marketing",
  },
  {
    id: "seo-optimization",
    number: "05",
    title: "SEO Optimization",
    shortDescription: "Improve your visibility on search engines.",
    icon: "search",
    capabilities: ["Technical SEO", "On-Page Structure", "Speed & Core Web Vitals"],
    queryValue: "SEO Optimization",
  },
  {
    id: "it-solutions",
    number: "06",
    title: "IT Solutions",
    shortDescription: "Smart technology solutions for business growth.",
    icon: "cpu",
    capabilities: ["Workflow Automation", "Cloud Deployment", "Ongoing Maintenance"],
    queryValue: "IT Solutions",
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Creative Approach",
    description: "Thoughtful design that turns complex ideas into clear, memorable interfaces.",
  },
  {
    number: "02",
    title: "Modern Technology",
    description: "Built on dependable, modern stacks engineered for speed and long-term maintainability.",
  },
  {
    number: "03",
    title: "Quality Work",
    description: "Attention to typography, responsiveness, accessibility, and clean engineering.",
  },
  {
    number: "04",
    title: "Reliable Support",
    description: "Clear communication and consistent technical assistance from launch onward.",
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Understand",
    description: "Clarify business goals, audience needs, and technical requirements before designing.",
  },
  {
    step: "02",
    title: "Plan",
    description: "Define site architecture, interface direction, and a focused delivery roadmap.",
  },
  {
    step: "03",
    title: "Develop",
    description: "Build responsive, fast, and reliable products with clean code and design precision.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Test across devices, deploy smoothly, and support your team as the product grows.",
  },
];
