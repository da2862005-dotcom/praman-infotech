import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/HeroVisual";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import { ProcessSection } from "@/components/ProcessSection";
import { FinalCTA } from "@/components/FinalCTA";
import { ProjectVisual } from "@/components/ProjectVisual";
import {
  ImageReveal,
  Reveal,
  TextReveal,
} from "@/components/MotionProvider";
import { ServiceIcon } from "@/components/ServiceIcon";
import { TechLogo } from "@/components/TechLogo";
import { SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { FEATURED_TECHNOLOGIES } from "@/data/technologies";

export default function HomePage() {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 3);
  const [leadProject, secondProject, thirdProject] = featuredProjects;

  return (
    <>
      {/* HERO — Compact, high-impact agency entrance */}
      <section className="relative overflow-hidden bg-white">
        {/* Subtle architectural grid & ambient blue wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_78%_68%_at_68%_42%,#000_22%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.09)_0%,transparent_70%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(16,26,64,0.045)_0%,transparent_72%)] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-5 pb-9 pt-6 sm:gap-9 sm:px-8 sm:pb-12 sm:pt-10 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pb-16 lg:pt-12">
          <div className="lg:col-span-6">
            <Reveal immediate delay={0} y={10}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F7] bg-[#F5F9FF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0868E8] sm:px-3.5 sm:py-1.5 sm:text-[11.5px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0868E8]" />
                Praman Infotech
              </div>
            </Reveal>

            <h1 className="mt-4 text-[33px] font-extrabold leading-[1.08] tracking-[-0.036em] text-[#101A40] sm:mt-5 sm:text-[48px] lg:text-[58px]">
              <TextReveal immediate delay={0.05}>
                Turning Ideas Into
              </TextReveal>
              <TextReveal immediate delay={0.14}>
                <span className="text-brand-gradient">Digital Experiences.</span>
              </TextReveal>
            </h1>

            <p className="mt-4 max-w-md text-[15.5px] leading-[1.62] text-[#6B7280] sm:mt-5 sm:text-[18px] sm:leading-[1.65]">
              We design and build digital solutions that help businesses grow.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/portfolio"
                className="btn-lift group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0868E8] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#0653BC] hover:shadow-[0_12px_28px_rgba(8,104,232,0.3)] sm:w-auto sm:py-3.5"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="btn-lift group inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-[#101A40]/20 bg-white px-6 py-3 text-[15px] font-semibold text-[#101A40] hover:border-[#101A40] hover:bg-[#F6F8FC] sm:w-auto sm:py-3.5"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Clean mobile-safe service category labels (no awkward wrapping or orphaned dots) */}
            <ul
              aria-label="Core disciplines"
              className="mt-6 grid grid-cols-2 gap-2 border-t border-[#E6EAF2] pt-4 text-[12px] font-medium text-[#777777] sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 sm:pt-5 sm:text-[12.5px]"
            >
              {["Websites", "Web Applications", "UI/UX Design", "IT Solutions"].map(
                (label) => (
                  <li
                    key={label}
                    className="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap rounded-sm border border-[#E6EAF2] bg-[#FAFBFD] px-2.5 py-1 text-[#4B5563] sm:gap-2 sm:rounded-full sm:px-3"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0868E8]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{label}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* A. INTRODUCTION — Smooth visual transition into deep navy band */}
      <section className="relative overflow-hidden bg-[#101A40] text-white">
        {/* Soft horizon seam & subtle blue accent line bridging white hero to navy */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#101A40] via-[#0868E8] to-[#101A40] opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0868E8]/14 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-45 [mask-image:radial-gradient(ellipse_65%_70%_at_80%_50%,#000_20%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.32)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-3">
                <div className="inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#5EA8FF]">
                  <span className="h-[1.5px] w-6 bg-[#5EA8FF]" />
                  Who We Are
                </div>
              </div>
              <div className="lg:col-span-9">
                <p className="max-w-3xl text-2xl font-semibold leading-[1.4] tracking-[-0.022em] text-white sm:text-3xl lg:text-[36px]">
                  We are Praman Infotech. We help businesses build their digital
                  presence through{" "}
                  <span className="text-[#69B0FF]">creative design</span> and{" "}
                  <span className="text-[#69B0FF]">reliable technology</span>.
                </p>
                <div className="mt-8 grid gap-6 border-t border-white/12 pt-7 sm:grid-cols-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#69B0FF]">
                      01 · Design
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold text-white">
                      Clean, Purposeful UI
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#69B0FF]">
                      02 · Engineering
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold text-white">
                      Fast &amp; Maintainable
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#69B0FF]">
                      03 · Support
                    </p>
                    <p className="mt-1.5 text-[15px] font-semibold text-white">
                      Built for Real Growth
                    </p>
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-8">
                  <Link
                    href="/about"
                    className="editorial-link text-[15px] font-semibold text-white"
                  >
                    <span>More about us</span>
                    <ArrowRight className="h-4 w-4 text-[#5EA8FF]" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* A2. CLIENTS & PARTNERS — Seamless infinite logo marquee */}
      <ClientLogoMarquee />

      {/* B. SERVICES — Expressive editorial agency layout */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
                  What We Do
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#101A40] sm:text-4xl lg:text-[44px]">
                  Our Services
                </h2>
              </div>
              <Link
                href="/services"
                className="editorial-link text-[14.5px] font-semibold text-[#101A40]"
              >
                <span>Explore all services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 divide-y divide-[#E6EAF2] border-y border-[#E6EAF2]">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.035} y={14}>
                <Link
                  href={`/services#${service.id}`}
                  className="group relative grid items-center gap-4 overflow-hidden py-7 transition-colors duration-300 hover:bg-[#F6F9FE] sm:grid-cols-12 sm:px-5 lg:py-9"
                >
                  {/* Animated left blue edge bar on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[3px] origin-bottom scale-y-0 bg-[#0868E8] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />

                  <div className="flex items-center gap-4 sm:col-span-2">
                    <span className="font-mono text-[13px] font-semibold text-[#0868E8]/75 transition-colors group-hover:text-[#0868E8]">
                      {service.number}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#EAF2FE] text-[#0868E8] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0868E8] group-hover:text-white">
                      <ServiceIcon name={service.icon} className="h-[18px] w-[18px]" />
                    </span>
                  </div>

                  <div className="sm:col-span-5">
                    <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[#101A40] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#0868E8] sm:text-[26px]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#777777] sm:col-span-4">
                    {service.shortDescription}
                  </p>

                  <div className="hidden justify-end sm:col-span-1 sm:flex">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6EAF2] text-[#777777] transition-all duration-300 group-hover:border-[#0868E8] group-hover:bg-[#0868E8] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* C. OUR PROCESS — How We Work */}
      <ProcessSection />

      {/* D. FEATURED PROJECTS — Real work showcase */}
      <section className="border-t border-[#E6EAF2] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
                  Our Work, Our Craft.
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#101A40] sm:text-4xl lg:text-[44px]">
                  Projects We&apos;ve Brought to Life.
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="btn-lift group inline-flex items-center gap-2 rounded-sm border border-[#101A40]/20 bg-white px-5 py-2.5 text-[14px] font-semibold text-[#101A40] hover:border-[#0868E8] hover:text-[#0868E8]"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          {/* Row 1: Asymmetric 7 / 5 split */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
            {leadProject && (
              <ImageReveal className="lg:col-span-7">
                <article className="group">
                  <a
                    href={leadProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${leadProject.title} live website`}
                    className="relative block overflow-hidden rounded-md border border-[#E2E8F2] shadow-[0_12px_32px_rgba(16,26,64,0.06)] transition-colors duration-300 hover:border-[#0868E8]/45"
                  >
                    <ProjectVisual
                      src={leadProject.screenshot}
                      alt={leadProject.screenshotAlt}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                    <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-white/95 text-[#101A40] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0868E8]">
                      {leadProject.category}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#94A3B8]">
                      {leadProject.number}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#101A40] transition-colors group-hover:text-[#0868E8] sm:text-[28px]">
                    <a
                      href={leadProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {leadProject.title}
                    </a>
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#777777]">
                    {leadProject.description}
                  </p>
                  <a
                    href={leadProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-4 text-[14px] font-semibold text-[#0868E8]"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              </ImageReveal>
            )}

            {secondProject && (
              <ImageReveal delay={0.08} className="lg:col-span-5">
                <article className="group flex h-full flex-col">
                  <a
                    href={secondProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${secondProject.title} live website`}
                    className="relative block overflow-hidden rounded-md border border-[#E2E8F2] shadow-[0_12px_32px_rgba(16,26,64,0.06)] transition-colors duration-300 hover:border-[#0868E8]/45"
                  >
                    <ProjectVisual
                      src={secondProject.screenshot}
                      alt={secondProject.screenshotAlt}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                    <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-white/95 text-[#101A40] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0868E8]">
                      {secondProject.category}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#94A3B8]">
                      {secondProject.number}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#101A40] transition-colors group-hover:text-[#0868E8]">
                    <a
                      href={secondProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {secondProject.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#777777]">
                    {secondProject.description}
                  </p>
                  <a
                    href={secondProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-4 text-[14px] font-semibold text-[#0868E8]"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              </ImageReveal>
            )}
          </div>

          {/* Row 2: Wide editorial horizontal feature */}
          {thirdProject && (
            <ImageReveal delay={0.12} className="mt-10 lg:mt-14">
              <article className="group grid items-center gap-8 overflow-hidden rounded-md border border-[#E2E8F2] bg-[#FAFBFD] shadow-[0_12px_32px_rgba(16,26,64,0.04)] transition-colors duration-300 hover:border-[#0868E8]/40 lg:grid-cols-12 lg:gap-12">
                <a
                  href={thirdProject.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${thirdProject.title} live website`}
                  className="relative block overflow-hidden lg:col-span-7"
                >
                  <ProjectVisual
                    src={thirdProject.screenshot}
                    alt={thirdProject.screenshotAlt}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </a>
                <div className="px-6 pb-8 lg:col-span-5 lg:py-10 lg:pl-0 lg:pr-10">
                  <div className="flex items-center gap-3">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0868E8]">
                      {thirdProject.category}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-[#94A3B8]">
                      {thirdProject.number}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-[#101A40] transition-colors group-hover:text-[#0868E8] sm:text-[28px]">
                    <a
                      href={thirdProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {thirdProject.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#777777]">
                    {thirdProject.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {thirdProject.features.slice(0, 4).map((feature) => (
                      <span
                        key={feature}
                        className="rounded-sm border border-[#E6EAF2] bg-white px-2.5 py-1 text-[12px] font-medium text-[#101A40]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <a
                      href={thirdProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lift inline-flex items-center gap-1.5 rounded-sm bg-[#101A40] px-4.5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0868E8]"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <Link
                      href="/portfolio"
                      className="editorial-link text-[14px] font-semibold text-[#101A40]"
                    >
                      <span>View All Projects</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            </ImageReveal>
          )}
        </div>
      </section>

      {/* E. TECHNOLOGIES — Airy typographic stack row */}
      <section className="border-t border-[#E6EAF2] bg-[#F6F8FC]/75">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
                  Our Stack
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[#101A40] sm:text-4xl">
                  Technologies We Use
                </h2>
              </div>
              <Link
                href="/technologies"
                className="editorial-link text-[14.5px] font-semibold text-[#101A40]"
              >
                <span>See full stack</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
              {FEATURED_TECHNOLOGIES.map((tech) => (
                <div
                  key={tech.key}
                  className="group flex items-center justify-center gap-3 rounded-sm border border-[#E6EAF2] bg-white px-4 py-6 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#0868E8]/35 hover:shadow-[0_10px_24px_rgba(16,26,64,0.05)]"
                >
                  <TechLogo
                    name={tech.key}
                    className="h-6 w-6 shrink-0 transition-transform duration-250 group-hover:scale-110"
                  />
                  <span className="text-[14px] font-semibold text-[#101A40]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* F. FINAL CTA */}
      <FinalCTA />
    </>
  );
}
