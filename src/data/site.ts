export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technologies", href: "/technologies" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const OFFICIAL_EMAIL = "pramaninfotech1@gmail.com";
export const OFFICIAL_WHATSAPP_NUMBER = "917863871861";

export const CONTACT_SERVICE_OPTIONS = [
  "Website Development",
  "Web Application Development",
  "UI/UX Design",
  "Digital Marketing",
  "SEO Optimization",
  "IT Solutions",
  "Other",
] as const;

export const CONTACT_BUDGET_OPTIONS = [
  "Under ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "Above ₹1,00,000",
  "Not decided yet",
] as const;

function normalizeSiteUrl(raw?: string): string {
  const value = raw?.trim() || "";
  if (!value) return "";
  try {
    const parsed = new URL(value);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.origin;
    }
    return "";
  } catch {
    return "";
  }
}

const configuredUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const SITE_CONFIG = {
  name: "Praman Infotech",
  tagline: "Turning Ideas Into Digital Experiences.",
  description:
    "We design and build modern websites, web applications, and digital solutions that help businesses grow.",
  /** Production origin from NEXT_PUBLIC_SITE_URL. Empty until configured (never invented). */
  url: configuredUrl,
  hasConfiguredUrl: Boolean(configuredUrl),
  /** Official company contact email */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || OFFICIAL_EMAIL,
  /** Official company WhatsApp number (internal click-to-chat only — never displayed publicly) */
  whatsappNumber: OFFICIAL_WHATSAPP_NUMBER,
};
