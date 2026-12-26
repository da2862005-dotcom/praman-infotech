import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import { FinalCTA } from "@/components/FinalCTA";
import { ImageReveal, Reveal } from "@/components/MotionProvider";
import { ServiceIcon } from "@/components/ServiceIcon";
import { TechLogo } from "@/components/TechLogo";
import { SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { FEATURED_TECHNOLOGIES } from "@/data/technologies";

function formatHost(url?: string): string {
  if (!url) return "pramaninfotech.in";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "pramaninfotech.in";
  }
}

function DarkBrowserPreview({
  project,
  sizes,
}: {
  project: ProjectItem;
  sizes: string;
}) {
  return (
    <div className="overflow-hidden rounded-[8px] border border-white/15 bg-[#0C1434] shadow-[0_24px_60px_rgba(2,6,22,0.58)] transition-colors duration-300 group-hover:border-[#0875EE]/60">
      <div className="flex items-center gap-2.5 border-b border-white/10 bg-[#121F50] px-3.5 py-2.5">
        <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[4px] bg-white/[0.06] px-2.5 py-1 font-mono text-[10.5px] text-[#B8C7E5]">
          <Lock className="h-2.5 w-2.5 shrink-0 text-[#4DA6FF]" />
          <span className="truncate">{formatHost(project.websiteUrl)}</span>
        </span>
        <span className="hidden w-6 shrink-0 sm:block" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101B42]">
        <Image
          src={project.screenshot}
          alt={project.screenshotAlt}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
      </div>
    </div>
  );
}

export default function HomePage() {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(
    0,
    3
  );
  const [leadProject, secondProject, thirdProject] = featuredProjects;

  return (
    <>
      {/* 1. MIDNIGHT NAVY HERO + INTERACTIVE 3D OBJECT + TICKER */}
      <HomeHero />

      {/* 2. COMPANY INTRODUCTION — Pure white editorial manifesto */}
      <section
        id="company-intro"
        className="scroll-mt-16 border-b border-[#E6EAF2] bg-white"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 min-[420px]:px-6 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-3">
                <div className="inline-flex items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#0875EE]">
                  <span className="h-[1.5px] w-6 bg-[#0875EE]" />
                  Who We Are
                </div>
                <p className="mt-3 hidden font-mono text-[12px] text-[#94A3B8] lg:block">
                  01 / STUDIO
                </p>
              </div>

              <div className="lg:col-span-9">
                <p className="max-w-4xl text-[26px] font-bold leading-[1.28] tracking-[-0.032em] text-[#101B42] sm:text-[36px] lg:text-[42px] lg:leading-[1.24]">
                  We are Praman Infotech. We help businesses build their digital
                  presence through{" "}
                  <span className="text-[#0875EE]">creative design</span> and{" "}
                  <span className="text-[#0875EE]">reliable technology</span>.
                </p>

                <div className="mt-10 grid gap-6 border-t border-[#E4EAF3] pt-7 sm:grid-cols-3 sm:gap-8">
                  <div>
                    <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#0875EE]">
                      01 · Design
                    </p>
                    <p className="mt-2 text-[17px] font-bold tracking-[-0.015em] text-[#101B42]">
                      Clean, Purposeful UI
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#0875EE]">
                      02 · Engineering
                    </p>
                    <p className="mt-2 text-[17px] font-bold tracking-[-0.015em] text-[#101B42]">
                      Fast &amp; Maintainable
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#0875EE]">
                      03 · Support
                    </p>
                    <p className="mt-2 text-[17px] font-bold tracking-[-0.015em] text-[#101B42]">
                      Built for Real Growth
                    </p>
                  </div>
                </div>

                <div className="mt-9">
                  <Link
                    href="/about"
                    className="editorial-link text-[15px] font-semibold text-[#101B42]"
                  >
                    <span>More about us</span>
                    <ArrowRight className="h-4 w-4 text-[#0875EE]" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CLIENTS & PARTNERS — Verified real logo marquee */}
      <ClientLogoMarquee />

      {/* 4. SERVICES — Editorial interactive horizontal rows (zero repetitive boxes) */}
      <section className="relative bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 min-[420px]:px-6 sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#0875EE]">
                  What We Do
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.036em] text-[#101B42] sm:text-4xl lg:text-[48px]">
                  Capabilities
                </h2>
              </div>
              <Link
                href="/services"
                className="editorial-link text-[14.5px] font-semibold text-[#101B42]"
              >
                <span>Explore all services</span>
                <ArrowRight className="h-4 w-4 text-[#0875EE]" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 divide-y divide-[#E6EAF2] border-y border-[#E6EAF2] lg:mt-14">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.03} y={14}>
                <Link
                  href={`/services#${service.id}`}
                  className="group relative grid items-center gap-4 overflow-hidden py-7 transition-colors duration-300 hover:bg-[#F5F8FF] sm:grid-cols-12 sm:px-5 lg:py-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 top-0 w-[3px] origin-bottom scale-y-0 bg-[#0875EE] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />

                  <div className="flex items-center gap-4 sm:col-span-2">
                    <span className="font-mono text-[13px] font-bold text-[#0875EE]/75 transition-colors group-hover:text-[#0875EE]">
                      {service.number}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FE] text-[#0875EE] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#0875EE] group-hover:text-white">
                      <ServiceIcon
                        name={service.icon}
                        className="h-[18px] w-[18px]"
                      />
                    </span>
                  </div>

                  <div className="sm:col-span-5">
                    <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[#101B42] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#0875EE] sm:text-[26px]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-[14.5px] leading-relaxed text-[#5E697F] sm:col-span-4 sm:text-[15px]">
                    {service.shortDescription}
                  </p>

                  <div className="hidden justify-end sm:col-span-1 sm:flex">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE4F0] text-[#5E697F] transition-all duration-300 group-hover:border-[#0875EE] group-hover:bg-[#0875EE] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED LIVE WORK — Contrasting Deep Midnight Navy Studio Showcase */}
      <section className="relative overflow-hidden bg-[#0B122E] text-white">
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0875EE] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_75%_25%,#000_15%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.28)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-20 min-[420px]:px-6 sm:px-8 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#6BB4FF]">
                  Selected Work
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.036em] text-white sm:text-4xl lg:text-[48px]">
                  Projects We&apos;ve Brought to Life.
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="btn-lift group inline-flex items-center gap-2 rounded-sm border border-white/20 bg-white/[0.05] px-5 py-2.5 text-[14px] font-semibold text-white backdrop-blur-sm hover:border-[#0875EE] hover:bg-[#0875EE]"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>

          {/* Row 1: Asymmetric 7 / 5 dark browser-frame spreads */}
          <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            {leadProject && (
              <ImageReveal className="lg:col-span-7">
                <article className="group">
                  <a
                    href={leadProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${leadProject.title} live website`}
                    className="block"
                  >
                    <DarkBrowserPreview
                      project={leadProject}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </a>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#6BB4FF]">
                      {leadProject.category}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-white/40">
                      {leadProject.number}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.026em] text-white transition-colors group-hover:text-[#78BAFF] sm:text-[30px]">
                    <a
                      href={leadProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {leadProject.title}
                    </a>
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#BAC8E2]">
                    {leadProject.description}
                  </p>
                  <a
                    href={leadProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-4 text-[14px] font-semibold text-[#6BB4FF]"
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
                    className="block"
                  >
                    <DarkBrowserPreview
                      project={secondProject}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                  </a>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#6BB4FF]">
                      {secondProject.category}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-white/40">
                      {secondProject.number}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.026em] text-white transition-colors group-hover:text-[#78BAFF]">
                    <a
                      href={secondProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {secondProject.title}
                    </a>
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#BAC8E2]">
                    {secondProject.description}
                  </p>
                  <a
                    href={secondProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-4 text-[14px] font-semibold text-[#6BB4FF]"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              </ImageReveal>
            )}
          </div>

          {/* Row 2: Wide featured horizontal plate */}
          {thirdProject && (
            <ImageReveal delay={0.12} className="mt-12 lg:mt-16">
              <article className="group grid items-center gap-8 rounded-[10px] border border-white/12 bg-white/[0.03] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-[#0875EE]/50 sm:p-7 lg:grid-cols-12 lg:gap-12 lg:p-10">
                <a
                  href={thirdProject.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${thirdProject.title} live website`}
                  className="block lg:col-span-7"
                >
                  <DarkBrowserPreview
                    project={thirdProject}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                  />
                </a>
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#6BB4FF]">
                      {thirdProject.category}
                    </span>
                    <span className="font-mono text-[12px] font-semibold text-white/40">
                      {thirdProject.number}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.026em] text-white transition-colors group-hover:text-[#78BAFF] sm:text-[30px]">
                    <a
                      href={thirdProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {thirdProject.title}
                    </a>
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.68] text-[#BAC8E2]">
                    {thirdProject.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {thirdProject.features.slice(0, 4).map((feature) => (
                      <span
                        key={feature}
                        className="rounded-sm border border-white/14 bg-white/[0.06] px-2.5 py-1 text-[11.5px] font-medium text-[#DAE6F8]"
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
                      className="btn-lift inline-flex items-center gap-1.5 rounded-sm bg-[#0875EE] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#2389FF]"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <Link
                      href="/portfolio"
                      className="editorial-link text-[14px] font-semibold text-white/90"
                    >
                      <span>View All Projects</span>
                      <ArrowRight className="h-4 w-4 text-[#6BB4FF]" />
                    </Link>
                  </div>
                </div>
              </article>
            </ImageReveal>
          )}
        </div>
      </section>

      {/* 6. TECHNOLOGIES — Clean typographic stack grid */}
      <section className="border-t border-[#E6EAF2] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 min-[420px]:px-6 sm:px-8 lg:px-10 lg:py-24">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#0875EE]">
                  Our Stack
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.036em] text-[#101B42] sm:text-4xl">
                  Technologies We Use
                </h2>
              </div>
              <Link
                href="/technologies"
                className="editorial-link text-[14.5px] font-semibold text-[#101B42]"
              >
                <span>See full stack</span>
                <ArrowRight className="h-4 w-4 text-[#0875EE]" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
              {FEATURED_TECHNOLOGIES.map((tech) => (
                <div
                  key={tech.key}
                  className="group flex items-center justify-center gap-3 rounded-sm border border-[#E6EAF2] bg-[#FAFBFD] px-4 py-6 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#0875EE]/40 hover:bg-white hover:shadow-[0_10px_24px_rgba(16,27,66,0.06)]"
                >
                  <TechLogo
                    name={tech.key}
                    className="h-6 w-6 shrink-0 transition-transform duration-250 group-hover:scale-110"
                  />
                  <span className="text-[14px] font-semibold text-[#101B42]">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <FinalCTA />
    </>
  );
}
