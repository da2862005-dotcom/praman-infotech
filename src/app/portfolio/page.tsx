import { FinalCTA } from "@/components/FinalCTA";
import { PageEnter } from "@/components/MotionProvider";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Portfolio",
  description:
    "Explore websites and AI web applications built by Praman Infotech: Dorva Tech Review, Arvalli Brandpack, Idea2Business, and Krushiv Agro.",
  path: "/portfolio",
  ogDescription:
    "Real client websites, business platforms, and AI SaaS applications delivered by Praman Infotech.",
});

export default function PortfolioPage() {
  return (
    <PageEnter>
      <PortfolioShowcase />
      <FinalCTA />
    </PageEnter>
  );
}
