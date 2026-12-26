export interface ClientLogoItem {
  id: string;
  name: string;
  logo: string;
  alt: string;
  width: number;
  height: number;
  websiteUrl?: string;
  /** Slight visual scale correction when a square/tall emblem needs balance beside wide wordmarks */
  visualClass?: string;
}

/**
 * Central client & partner logo data file for Praman Infotech.
 * Contains only real, verified businesses we have worked with.
 * To add a new client logo, place its asset inside public/images/clients/
 * and append an entry here.
 */
export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: "arvalli-brandpack",
    name: "Arvalli Brandpack",
    logo: "/images/clients/arvalli-brandpack.png",
    alt: "Arvalli Brandpack logo",
    width: 807,
    height: 171,
    websiteUrl: "https://aravalli.dorvatechreview.in/",
    visualClass: "h-7 sm:h-8",
  },
  {
    id: "idea2business",
    name: "Idea2Business",
    logo: "/images/clients/idea2business.png",
    alt: "Idea2Business logo",
    width: 832,
    height: 135,
    websiteUrl: "https://idea2business-zeta.vercel.app/",
    visualClass: "h-8 sm:h-9",
  },
  {
    id: "dorva-tech-review",
    name: "Dorva Tech Review",
    logo: "/images/clients/dorva-tech-review.png",
    alt: "Dorva Tech Review logo",
    width: 307,
    height: 104,
    websiteUrl: "https://www.dorvatechreview.in/",
    visualClass: "h-9 sm:h-10",
  },
  {
    id: "krushiv-agro",
    name: "Krushiv Agro",
    logo: "/images/clients/krushiv-agro.png",
    alt: "Krushiv Agro logo",
    width: 480,
    height: 502,
    visualClass: "h-[70px] sm:h-[78px]",
  },
];
