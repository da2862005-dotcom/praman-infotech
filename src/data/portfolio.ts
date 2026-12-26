export type ProjectFilterCategory =
  | "All Projects"
  | "Websites"
  | "Web Applications"
  | "Business Websites";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[];
  description: string;
  overview: string;
  features: string[];
  websiteUrl?: string;
  screenshot: string;
  screenshotAlt: string;
  visualMode?: "screenshot" | "logo";
  serviceQuery: string;
  featured: boolean;
}

export const PORTFOLIO_FILTERS: ProjectFilterCategory[] = [
  "All Projects",
  "Websites",
  "Web Applications",
  "Business Websites",
];

/**
 * Central portfolio catalog for Praman Infotech.
 * Add future live projects here to automatically update both
 * the /portfolio page and the homepage Featured Work section.
 */
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "dorva-tech-review",
    number: "01",
    title: "Dorva Tech Review",
    category: "Web Application / SaaS",
    filterCategories: ["Web Applications"],
    description:
      "An AI-powered review management platform that helps businesses collect customer feedback through QR codes and simplify their Google review experience.",
    overview:
      "Dorva Tech Review turns customer visits into genuine Google reviews in under 30 seconds. Businesses generate printable digital QR codes (SVG & PNG), customers scan without installing an app, get AI assistance drafting feedback, copy the text, and open the Google review page directly.",
    features: [
      "QR Code Generation",
      "AI Review Drafting",
      "Google Review Integration",
      "Business Dashboard",
      "Review Management",
    ],
    websiteUrl: "https://www.dorvatechreview.in/",
    screenshot: "/images/projects/dorva-tech-review.png",
    screenshotAlt:
      "Dorva Tech Review live website showing the AI-powered Google review QR code platform",
    visualMode: "screenshot",
    serviceQuery: "Web Application Development",
    featured: true,
  },
  {
    id: "arvalli-brandpack",
    number: "02",
    title: "Arvalli Brandpack",
    category: "Business Website",
    filterCategories: ["Websites", "Business Websites"],
    description:
      "A business website for Arvalli Brandpack presenting custom packaging, branding materials, and promotional product solutions with a streamlined quote flow.",
    overview:
      "Built for a packaging and branding company serving businesses across Gujarat and India, the website organizes custom packaging, brand print materials, and promotional products alongside industry highlights, a portfolio section, blog, and Request a Quote inquiries.",
    features: [
      "Custom Packaging Solutions (Paper Carry Bags, Sweet & Food Boxes, Garment Bags)",
      "Branding Solutions (Business Cards, Brochures, Logo Design, Labels & Stickers)",
      "Promotional Products (QR Stands, Table Tents, Menu Holders)",
      "Industries, Portfolio & Blog Sections",
      "Request a Quote Inquiry Workflow",
    ],
    websiteUrl: "https://aravalli.dorvatechreview.in/",
    screenshot: "/images/projects/arvalli-brandpack.png",
    screenshotAlt:
      "Arvalli Brandpack live business website showcasing custom packaging and branding solutions",
    visualMode: "screenshot",
    serviceQuery: "Website Development",
    featured: true,
  },
  {
    id: "idea2business",
    number: "03",
    title: "Idea2Business",
    category: "AI Web Application",
    filterCategories: ["Web Applications"],
    description:
      "An AI-powered startup intelligence platform that helps entrepreneurs analyze business ideas, research markets, and create business plans.",
    overview:
      "Idea2Business combines artificial intelligence with real-time market signals to guide founders from raw idea to structured plan—covering validation scoring, market potential, competitor evaluation, financial projections, and side-by-side startup comparisons.",
    features: [
      "AI Startup Analysis",
      "Market Research",
      "Competitor Analysis",
      "SWOT Analysis",
      "Financial Forecasting",
      "Business Plan Generation",
      "Startup Comparison",
    ],
    websiteUrl: "https://idea2business-zeta.vercel.app/",
    screenshot: "/images/projects/idea2business.png",
    screenshotAlt:
      "Idea2Business live AI startup intelligence dashboard and analysis platform",
    visualMode: "screenshot",
    serviceQuery: "Web Application Development",
    featured: true,
  },
  {
    id: "krushiv-agro",
    number: "04",
    title: "Krushiv Agro",
    category: "Business Website",
    filterCategories: ["Websites", "Business Websites"],
    description:
      "A verified client project for Krushiv Agro. Full website preview and live link will be published here once provided.",
    overview:
      "Krushiv Agro is part of our verified client showcase. We display the official brand logo here until the final live website URL and screenshot preview are shared for public listing.",
    features: ["Client Brand Showcase", "Responsive Digital Presence"],
    screenshot: "/images/clients/krushiv-agro.png",
    screenshotAlt: "Krushiv Agro official brand logo",
    visualMode: "logo",
    serviceQuery: "Website Development",
    featured: false,
  },
];
