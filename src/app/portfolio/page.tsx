import { FinalCTA } from "@/components/FinalCTA";
import { PageEnter, TextReveal } from "@/components/MotionProvider";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Portfolio",
  description:
    "Explore real websites and AI web applications built by Praman Infotech: Dorva Tech Review, Arvalli Brandpack, and Idea2Business.",
  path: "/portfolio",
  ogDescription:
    "Real client websites, business platforms, and AI SaaS applications delivered by Praman Infotech.",
});

export default function PortfolioPage() {
  return (
    <PageEnter>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[#E6EAF2] bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.08)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-14 lg:px-10 lg:pb-14 lg:pt-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
            Our Work, Our Craft.
          </p>
          <h1 className="mt-3 max-w-3xl text-[34px] font-extrabold tracking-[-0.038em] text-[#101A40] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
            <TextReveal immediate delay={0.04}>
              Projects We&apos;ve Brought to Life.
            </TextReveal>
          </h1>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-[1.65] text-[#777777]">
            A curated showcase of real websites and web applications engineered
            for businesses across SaaS, packaging, and startup intelligence.
          </p>
        </div>
      </section>

      {/* Filterable Real Projects Grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
          <PortfolioGrid />
        </div>
      </section>

      <FinalCTA />
    </PageEnter>
  );
}
