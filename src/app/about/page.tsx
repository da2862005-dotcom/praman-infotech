import { AboutExperience } from "@/components/AboutExperience";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "We Turn Ideas Into Digital Reality. Meet the founders behind Praman Infotech — Darsh Patel, Divya Patel, and Om Patel.",
  path: "/about",
  ogDescription:
    "We Turn Ideas Into Digital Reality. Meet the three brothers behind Praman Infotech.",
});

export default function AboutPage() {
  return <AboutExperience />;
}
