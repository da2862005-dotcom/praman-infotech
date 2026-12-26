"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Globe,
  Layers,
  PenTool,
  TrendingUp,
} from "lucide-react";
import { EASE_PREMIUM } from "./MotionProvider";

type StudioIconKey = "globe" | "layers" | "penTool" | "growth" | "cpu";

interface CapabilityCard {
  id: string;
  secondaryAnchor?: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  queryValue: string;
  icon: StudioIconKey;
  featured?: boolean;
  /** Distinct subtle blue visual treatment per card */
  surfaceClass: string;
  borderGlowClass: string;
  iconPlateClass: string;
  cornerWashClass: string;
  gridSpanClass: string;
  decorPattern?: "grid" | "dots" | "none";
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive and fast websites for your business — crafted with clean architecture, sharp typography, and SEO-ready structure built to convert.",
    tags: ["Responsive Design", "Performance First", "SEO-Ready Structure"],
    queryValue: "Website Development",
    icon: "globe",
    featured: true,
    surfaceClass:
      "bg-[#101A42] text-white border-[#1E2E68] hover:border-[#3B8DF0]/70 hover:shadow-[0_24px_60px_rgba(16,26,66,0.28)]",
    borderGlowClass:
      "from-[#1673E6] via-[#5EA8FF] to-[#1673E6]",
    iconPlateClass:
      "bg-gradient-to-br from-[#1673E6] to-[#3B8DF0] text-white shadow-[0_12px_28px_rgba(22,115,230,0.42)]",
    cornerWashClass:
      "bg-[radial-gradient(circle,rgba(22,115,230,0.34)_0%,rgba(94,168,255,0.08)_46%,transparent_72%)]",
    gridSpanClass: "lg:col-span-7",
    decorPattern: "grid",
  },
  {
    id: "web-application-development",
    number: "02",
    title: "Web Application Development",
    description: "Powerful web applications built around your needs.",
    tags: ["Custom Architecture", "API Integration", "Scalable Databases"],
    queryValue: "Web Application Development",
    icon: "layers",
    surfaceClass:
      "bg-gradient-to-br from-white via-white to-[#F3F8FF] text-[#101A42] border-[#DCE5F4] hover:border-[#1673E6]/55 hover:shadow-[0_20px_48px_rgba(22,115,230,0.12)]",
    borderGlowClass:
      "from-[#101A42] via-[#1673E6] to-[#5EA8FF]",
    iconPlateClass:
      "bg-[#101A42] text-[#78BAFF] shadow-[0_10px_24px_rgba(16,26,66,0.18)]",
    cornerWashClass:
      "bg-[radial-gradient(circle,rgba(22,115,230,0.14)_0%,transparent_70%)]",
    gridSpanClass: "lg:col-span-5",
    decorPattern: "none",
  },
  {
    id: "ui-ux-design",
    number: "03",
    title: "UI/UX Design",
    description: "Simple, attractive and user-friendly digital experiences.",
    tags: ["Wireframing & Flows", "Interface Systems", "Interactive Prototypes"],
    queryValue: "UI/UX Design",
    icon: "penTool",
    surfaceClass:
      "bg-gradient-to-b from-[#F8FBFF] to-white text-[#101A42] border-[#DCE5F4] hover:border-[#2E8FFF]/60 hover:shadow-[0_20px_48px_rgba(46,143,255,0.12)]",
    borderGlowClass:
      "from-[#5EA8FF] via-[#1673E6] to-[#101A42]",
    iconPlateClass:
      "border border-[#C9DCF9] bg-[#EAF3FF] text-[#1673E6]",
    cornerWashClass:
      "bg-[radial-gradient(circle,rgba(94,168,255,0.18)_0%,transparent_70%)]",
    gridSpanClass: "lg:col-span-4",
    decorPattern: "none",
  },
  {
    id: "seo-optimization",
    secondaryAnchor: "digital-marketing",
    number: "04",
    title: "SEO & Digital Marketing",
    description:
      "Improve your visibility on search engines and help your business reach more people online.",
    tags: [
      "Technical SEO",
      "Core Web Vitals",
      "Campaign Strategy",
      "Audience Growth",
    ],
    queryValue: "SEO Optimization",
    icon: "growth",
    surfaceClass:
      "bg-white text-[#101A42] border-[#DCE5F4] hover:border-[#1673E6]/55 hover:shadow-[0_20px_48px_rgba(22,115,230,0.11)]",
    borderGlowClass:
      "from-[#1673E6] via-[#2E8FFF] to-[#101A42]",
    iconPlateClass:
      "bg-gradient-to-br from-[#1673E6] to-[#0D4FA8] text-white shadow-[0_10px_24px_rgba(22,115,230,0.24)]",
    cornerWashClass:
      "bg-[radial-gradient(circle,rgba(22,115,230,0.11)_0%,transparent_70%)]",
    gridSpanClass: "lg:col-span-4",
    decorPattern: "dots",
  },
  {
    id: "it-solutions",
    number: "05",
    title: "IT Solutions",
    description: "Smart technology solutions for business growth.",
    tags: ["Workflow Automation", "Cloud Deployment", "Ongoing Maintenance"],
    queryValue: "IT Solutions",
    icon: "cpu",
    surfaceClass:
      "bg-gradient-to-br from-[#F2F7FF] via-[#F7FAFF] to-white text-[#101A42] border-[#D3E2F7] hover:border-[#1673E6]/60 hover:shadow-[0_20px_48px_rgba(16,26,66,0.11)]",
    borderGlowClass:
      "from-[#101A42] via-[#3B8DF0] to-[#1673E6]",
    iconPlateClass:
      "border border-[#1673E6]/25 bg-white text-[#1673E6] shadow-[0_8px_20px_rgba(22,115,230,0.12)]",
    cornerWashClass:
      "bg-[radial-gradient(circle,rgba(16,26,66,0.08)_0%,transparent_70%)]",
    gridSpanClass: "lg:col-span-4",
    decorPattern: "none",
  },
];

// Deterministic subtle floating particles (no hydration mismatch)
const HERO_PARTICLES = [
  { left: "8%", top: "24%", size: 3.5, duration: 9, delay: 0 },
  { left: "22%", top: "76%", size: 3, duration: 11, delay: 1.1 },
  { left: "76%", top: "22%", size: 4, duration: 10, delay: 0.4 },
  { left: "88%", top: "62%", size: 3.5, duration: 12, delay: 1.6 },
  { left: "93%", top: "30%", size: 2.5, duration: 8.5, delay: 0.8 },
];

function StudioIcon({
  name,
  className = "h-7 w-7",
}: {
  name: StudioIconKey;
  className?: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} strokeWidth={1.65} />;
    case "layers":
      return <Layers className={className} strokeWidth={1.65} />;
    case "penTool":
      return <PenTool className={className} strokeWidth={1.65} />;
    case "growth":
      return <TrendingUp className={className} strokeWidth={1.65} />;
    case "cpu":
      return <Cpu className={className} strokeWidth={1.65} />;
  }
}

export function ServicesExperience() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="overflow-x-clip">
      {/* ================================================================
          HERO SECTION — Navy & royal blue studio canvas with subtle
          animated grid, soft radial gradients & lightweight particles
      ================================================================= */}
      <section
        aria-labelledby="services-hero-heading"
        className="relative overflow-hidden bg-[#101A42] text-white"
      >
        {/* Subtle animated architectural grid */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced ? undefined : { opacity: [0.35, 0.55, 0.35] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,#000_25%,transparent_82%)]"
        />

        {/* Soft royal blue radial glow accents */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.42, 0.62, 0.42] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 right-[10%] h-[420px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(22,115,230,0.34)_0%,rgba(94,168,255,0.08)_45%,transparent_72%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(22,115,230,0.22)_0%,transparent_70%)] blur-3xl"
        />

        {/* Minimal floating particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {HERO_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={
                prefersReduced
                  ? undefined
                  : { y: [0, -12, 0], opacity: [0.22, 0.68, 0.22] }
              }
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute rounded-full bg-[#6BB4FF] ${
                idx < 2 ? "hidden sm:block" : "block"
              }`}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-11 min-[420px]:px-6 sm:px-8 sm:pb-16 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-20">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-[#5EA8FF]/30 bg-[#1673E6]/18 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8AC4FF] backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#5EA8FF]" />
            Our Capabilities
          </motion.div>

          <motion.h1
            id="services-hero-heading"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.06, ease: EASE_PREMIUM }}
            className="mt-5 max-w-4xl text-[32px] font-extrabold leading-[1.09] tracking-[-0.036em] text-white min-[390px]:text-[35px] sm:mt-6 sm:text-[48px] lg:text-[60px] lg:leading-[1.05]"
          >
            We Build{" "}
            <span className="bg-gradient-to-r from-[#5BA8FF] via-[#2B8CFF] to-[#87C6FF] bg-clip-text text-transparent">
              Digital Experiences
            </span>{" "}
            That{" "}
            <span className="bg-gradient-to-r from-[#5BA8FF] to-[#1673E6] bg-clip-text text-transparent">
              Move Businesses Forward.
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_PREMIUM }}
            className="mt-4 max-w-2xl text-[15.5px] leading-[1.65] text-[#C4D1E8] sm:mt-6 sm:text-[18px]"
          >
            From powerful websites to intelligent applications, we turn business
            challenges into digital solutions.
          </motion.p>
        </div>

        {/* Crisp electric-blue seam bridging dark hero to white studio grid */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#1673E6] to-transparent"
        />
      </section>

      {/* ================================================================
          CAPABILITIES GRID — Asymmetric desktop bento (7/5 + 4/4/4)
          with distinct full-width studio cards on mobile
      ================================================================= */}
      <section
        aria-label="Service capabilities"
        className="relative bg-gradient-to-b from-[#F5F8FE] via-white to-white py-10 sm:py-14 lg:py-20"
      >
        {/* Very faint background dot texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-dots opacity-25 [mask-image:linear-gradient(to_bottom,#000_0%,transparent_55%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 min-[420px]:px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-7">
            {CAPABILITY_CARDS.map((card, idx) => {
              const isFeatured = Boolean(card.featured);

              return (
                <motion.article
                  key={card.id}
                  id={card.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.52,
                    delay: Math.min(idx * 0.06, 0.24),
                    ease: EASE_PREMIUM,
                  }}
                  className={`group relative flex scroll-mt-24 flex-col overflow-hidden rounded-[20px] border p-6 shadow-[0_8px_28px_rgba(16,26,66,0.05)] transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${
                    isFeatured ? "lg:p-10" : "lg:p-8"
                  } ${card.surfaceClass} ${card.gridSpanClass}`}
                >
                  {/* Secondary anchor preservation (#digital-marketing) */}
                  {card.secondaryAnchor && (
                    <span
                      id={card.secondaryAnchor}
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-24 left-0"
                    />
                  )}

                  {/* Animated top gradient border highlight */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-100 bg-gradient-to-r opacity-75 transition-all duration-500 group-hover:opacity-100 lg:scale-x-0 lg:group-hover:scale-x-100 ${card.borderGlowClass}`}
                  />

                  {/* Optional subtle card pattern */}
                  {card.decorPattern === "grid" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-35 [mask-image:radial-gradient(ellipse_75%_70%_at_85%_20%,#000_15%,transparent_75%)]"
                    />
                  )}
                  {card.decorPattern === "dots" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-0 h-36 w-36 bg-subtle-dots opacity-55 [mask-image:radial-gradient(circle_at_top_right,#000_10%,transparent_72%)]"
                    />
                  )}

                  {/* Soft corner blue radial accent */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${
                      isFeatured ? "opacity-80 lg:h-64 lg:w-64" : "opacity-60"
                    } ${card.cornerWashClass}`}
                  />

                  {/* Top Row: Large Icon + Prominent Service Number */}
                  <div className="relative flex items-start justify-between gap-4">
                    <div
                      className={`flex items-center justify-center rounded-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:rotate-[-3deg] group-hover:scale-105 ${
                        isFeatured
                          ? "h-14 w-14 sm:h-16 sm:w-16"
                          : "h-14 w-14"
                      } ${card.iconPlateClass}`}
                    >
                      <StudioIcon
                        name={card.icon}
                        className={
                          isFeatured
                            ? "h-7 w-7 sm:h-8 sm:w-8"
                            : "h-6 w-6 sm:h-7 sm:w-7"
                        }
                      />
                    </div>

                    <div className="flex flex-col items-end">
                      <span
                        className={`font-mono font-extrabold leading-none tracking-[-0.04em] transition-colors duration-300 ${
                          isFeatured
                            ? "text-[34px] text-white/20 group-hover:text-[#5EA8FF]/55 sm:text-[44px]"
                            : "text-[30px] text-[#101A42]/10 group-hover:text-[#1673E6]/30 sm:text-[34px]"
                        }`}
                      >
                        {card.number}
                      </span>
                      {isFeatured && (
                        <span className="mt-1.5 rounded-full border border-[#5EA8FF]/30 bg-[#1673E6]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8AC4FF]">
                          Core Focus
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Short Description */}
                  <div
                    className={`relative ${
                      isFeatured ? "mt-7 sm:mt-10" : "mt-6"
                    }`}
                  >
                    <h2
                      className={`font-extrabold tracking-[-0.028em] transition-colors duration-250 ${
                        isFeatured
                          ? "text-[25px] leading-[1.14] text-white sm:text-[32px] lg:text-[36px]"
                          : "text-[22px] leading-[1.2] text-[#101A42] group-hover:text-[#1673E6] sm:text-[24px]"
                      }`}
                    >
                      {card.title}
                    </h2>
                    <p
                      className={`mt-3 leading-[1.65] ${
                        isFeatured
                          ? "max-w-xl text-[15px] text-[#C4D1E8] sm:text-[16.5px]"
                          : "text-[14.5px] text-[#5F6B82] sm:text-[15px]"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Skill Tags */}
                  <div className="relative mt-5 flex flex-wrap gap-2 sm:mt-6">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-colors duration-250 ${
                          isFeatured
                            ? "border-white/15 bg-white/[0.07] text-[#DDE8F8] group-hover:border-[#5EA8FF]/40"
                            : "border-[#DCE6F5] bg-[#F5F9FF] text-[#101A42]/90 group-hover:border-[#1673E6]/35 group-hover:text-[#1673E6]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom Exploration Link with Animated Arrow */}
                  <div
                    className={`relative mt-auto pt-6 ${
                      isFeatured ? "sm:pt-9" : "sm:pt-7"
                    }`}
                  >
                    <Link
                      href={`/contact?service=${encodeURIComponent(card.queryValue)}`}
                      className={`group/cta flex items-center justify-between border-t pt-4 text-[14px] font-semibold transition-colors ${
                        isFeatured
                          ? "border-white/12 text-white hover:text-[#78BAFF]"
                          : "border-[#E8EEF7] text-[#101A42] hover:text-[#1673E6]"
                      }`}
                    >
                      <span>Discuss Project</span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                          isFeatured
                            ? "border-white/20 bg-white/10 text-white group-hover:border-[#1673E6] group-hover:bg-[#1673E6]"
                            : "border-[#DCE5F4] bg-white text-[#101A42] group-hover:border-[#1673E6] group-hover:bg-[#1673E6] group-hover:text-white"
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                      </span>
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
