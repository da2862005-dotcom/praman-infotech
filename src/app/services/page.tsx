import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FinalCTA } from "@/components/FinalCTA";
import { PageEnter, Reveal, TextReveal } from "@/components/MotionProvider";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SERVICES } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Website development, web application development, UI/UX design, digital marketing, SEO optimization, and IT solutions by Praman Infotech.",
  path: "/services",
  ogDescription:
    "Website development, web applications, UI/UX design, digital marketing, SEO, and IT solutions built for business growth.",
});

export default function ServicesPage() {
  return (
    <PageEnter>
      {/* Compact Header */}
      <section className="relative overflow-hidden border-b border-[#E6EAF2] bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.08)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-14 lg:px-10 lg:pb-12 lg:pt-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
            Capabilities
          </p>
          <h1 className="mt-3 max-w-3xl text-[34px] font-extrabold tracking-[-0.038em] text-[#101A40] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
            <TextReveal immediate delay={0.04}>
              Focused Digital Services.
            </TextReveal>
          </h1>
          <p className="mt-4 max-w-xl text-[16.5px] leading-[1.65] text-[#777777]">
            Practical design and engineering services built to help your
            business look sharper and run smarter online.
          </p>
        </div>
      </section>

      {/* Services Editorial List — Tight transition directly from intro */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-0 sm:px-8 lg:px-10 lg:pb-14">
          <div className="divide-y divide-[#E6EAF2]">
            {SERVICES.map((service, index) => (
              <Reveal key={service.id} delay={index * 0.035} y={14}>
                <article
                  id={service.id}
                  className="group relative grid scroll-mt-20 gap-6 overflow-hidden px-1 py-8 transition-colors duration-300 hover:bg-[#F6F9FE] sm:px-5 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[3px] origin-bottom scale-y-0 bg-[#0868E8] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />

                  {/* Number & Icon */}
                  <div className="flex items-center gap-4 lg:col-span-2">
                    <span className="font-mono text-[13px] font-semibold text-[#0868E8]/80">
                      {service.number}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#DCE7FA] bg-[#EAF2FE] text-[#0868E8] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#0868E8] group-hover:bg-[#0868E8] group-hover:text-white group-hover:shadow-[0_10px_22px_rgba(8,104,232,0.22)]">
                      <ServiceIcon name={service.icon} className="h-5 w-5" />
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <div className="lg:col-span-5">
                    <h2 className="text-[24px] font-bold tracking-[-0.028em] text-[#101A40] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0868E8] sm:text-[28px] sm:leading-[1.15]">
                      {service.title}
                    </h2>
                    <p className="mt-2 max-w-md text-[15.5px] leading-[1.6] text-[#777777]">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Concise Capabilities */}
                  <div className="flex flex-wrap gap-2 lg:col-span-3">
                    {service.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-sm border border-[#E6EAF2] bg-white px-2.5 py-1 text-[12px] font-medium text-[#101A40] transition-colors group-hover:border-[#CFE0FA]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="lg:col-span-2 lg:text-right">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.queryValue)}`}
                      className="editorial-link text-[14px] font-semibold text-[#0868E8]"
                    >
                      <span>Discuss Project</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        eyebrow="Next Step"
        heading="Have a project in mind? Let's discuss."
        buttonLabel="Let's Talk"
      />
    </PageEnter>
  );
}
