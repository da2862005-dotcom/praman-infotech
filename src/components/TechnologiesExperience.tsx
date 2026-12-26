"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Layers,
  PenTool,
  Server,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  ECOSYSTEM_CATEGORIES,
  type EcosystemCategory,
} from "@/data/technologies";
import { TechLogo } from "./TechLogo";
import { EASE_PREMIUM } from "./MotionProvider";

// Orbital node coordinates in a 440x440 SVG coordinate space around center (220, 220)
const NODE_POSITIONS: Array<{
  x: number;
  y: number;
  leftPct: string;
  topPct: string;
}> = [
  { x: 220, y: 58, leftPct: "50%", topPct: "13.2%" }, // 01 Frontend (top)
  { x: 374, y: 168, leftPct: "85%", topPct: "38.2%" }, // 02 Backend (top-right)
  { x: 318, y: 348, leftPct: "72.3%", topPct: "79.1%" }, // 03 Database (bottom-right)
  { x: 122, y: 348, leftPct: "27.7%", topPct: "79.1%" }, // 04 Cloud & Deployment (bottom-left)
  { x: 66, y: 168, leftPct: "15%", topPct: "38.2%" }, // 05 UI/UX Design (top-left)
];

const HERO_ORBIT_LOGOS: Array<{
  key: "react" | "nextjs" | "nodejs" | "postgresql" | "vercel" | "figma";
  left: string;
  top: string;
  size: string;
  delay: number;
}> = [
  { key: "react", left: "16%", top: "16%", size: "h-14 w-14", delay: 0 },
  { key: "nextjs", left: "70%", top: "10%", size: "h-13 w-13", delay: 0.5 },
  { key: "nodejs", left: "80%", top: "48%", size: "h-14 w-14", delay: 0.9 },
  { key: "postgresql", left: "66%", top: "80%", size: "h-12 w-12", delay: 1.3 },
  { key: "figma", left: "12%", top: "68%", size: "h-13 w-13", delay: 0.7 },
  { key: "vercel", left: "34%", top: "84%", size: "h-12 w-12", delay: 1.1 },
];

const PRINCIPLES = [
  {
    icon: Sparkles,
    title: "Project Requirements",
    description:
      "Every stack decision starts with your product goals — never trend-chasing or bloated defaults.",
  },
  {
    icon: Zap,
    title: "Performance First",
    description:
      "Modern rendering, clean bundles, and edge-ready hosting keep every screen fast on real devices.",
  },
  {
    icon: Layers,
    title: "Built to Scale",
    description:
      "Modular frontends, reliable APIs, and structured databases ready to grow as usage expands.",
  },
  {
    icon: ShieldCheck,
    title: "Easy Maintainability",
    description:
      "Widely adopted, well-documented tools so your team can update and extend with confidence.",
  },
];

const STACK_BLUEPRINT_LAYERS = [
  {
    index: "01",
    label: "Interface Layer",
    tools: "React · Next.js · Tailwind · Figma · Framer",
    accent: "from-[#0875EE] to-[#5EA8FF]",
  },
  {
    index: "02",
    label: "API & Logic Layer",
    tools: "Node.js · Express.js · Python",
    accent: "from-[#1A357A] to-[#0875EE]",
  },
  {
    index: "03",
    label: "Data Persistence",
    tools: "PostgreSQL · MongoDB",
    accent: "from-[#0E245C] to-[#2B8CFF]",
  },
  {
    index: "04",
    label: "Global Edge Cloud",
    tools: "Vercel · Cloudflare · Netlify · Render",
    accent: "from-[#0875EE] to-[#101B42]",
  },
];

function CategoryIcon({
  id,
  className = "h-4 w-4",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "frontend":
      return <Code2 className={className} strokeWidth={1.85} />;
    case "backend":
      return <Server className={className} strokeWidth={1.85} />;
    case "database":
      return <Database className={className} strokeWidth={1.85} />;
    case "cloud":
      return <Cloud className={className} strokeWidth={1.85} />;
    default:
      return <PenTool className={className} strokeWidth={1.85} />;
  }
}

export function TechnologiesExperience() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(
    ECOSYSTEM_CATEGORIES[0].id
  );
  const activeCategory: EcosystemCategory =
    ECOSYSTEM_CATEGORIES.find((c) => c.id === activeId) ??
    ECOSYSTEM_CATEGORIES[0];

  const totalTechCount = ECOSYSTEM_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <div className="overflow-x-clip">
      {/* ================================================================
          1. HERO — Deep Midnight Navy Ecosystem Entrance
      ================================================================= */}
      <section
        aria-labelledby="tech-hero-heading"
        className="relative overflow-hidden bg-[#070D21] text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_90%_80%_at_65%_42%,#000_20%,transparent_84%)]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.09, 1], opacity: [0.42, 0.68, 0.42] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.34)_0%,rgba(94,168,255,0.08)_46%,transparent_72%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#0875EE]/85 to-transparent"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-12 min-[420px]:px-6 sm:px-8 sm:pb-18 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-24 lg:pt-20">
          {/* Copy column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2 rounded-full border border-[#5EA8FF]/30 bg-[#0875EE]/16 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8AC4FF] backdrop-blur-sm sm:text-[11px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#5EA8FF]" />
              Our Technology Ecosystem
            </motion.div>

            <motion.h1
              id="tech-hero-heading"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_PREMIUM }}
              className="mt-5 text-[34px] font-extrabold leading-[1.06] tracking-[-0.038em] text-white min-[390px]:text-[38px] sm:text-[52px] lg:text-[64px]"
            >
              Powered by the right technology.
              <span className="mt-2 block bg-gradient-to-r from-[#5BA8FF] via-[#0875EE] to-[#98CEFF] bg-clip-text text-transparent">
                Engineered for what&apos;s next.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.18, ease: EASE_PREMIUM }}
              className="mt-5 max-w-xl text-[15.5px] leading-[1.68] text-[#BFCDE6] sm:text-[18px]"
            >
              We combine modern frameworks, reliable infrastructure and
              intelligent tools to build digital experiences that perform.
            </motion.p>
          </div>

          {/* Animated Network Constellation Visual */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto h-[260px] w-full max-w-[380px] sm:h-[320px] sm:max-w-[420px] lg:h-[360px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 360 320"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="tech-net-grad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#6BB4FF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#0875EE" stopOpacity="0.18" />
                  </linearGradient>
                </defs>
                {/* Connecting network lines from center node */}
                {[
                  "M180 160 L78 72",
                  "M180 160 L272 52",
                  "M180 160 L306 168",
                  "M180 160 L256 268",
                  "M180 160 L64 236",
                  "M180 160 L142 282",
                  "M78 72 L272 52",
                  "M272 52 L306 168",
                  "M64 236 L142 282",
                ].map((d, idx) => (
                  <motion.path
                    key={idx}
                    d={d}
                    stroke="url(#tech-net-grad)"
                    strokeWidth="1.2"
                    strokeDasharray={idx >= 6 ? "3 5" : undefined}
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: idx >= 6 ? 0.45 : 0.72 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.2 + idx * 0.06,
                      ease: EASE_PREMIUM,
                    }}
                  />
                ))}
                {/* Outer orbit circle */}
                <motion.circle
                  cx="180"
                  cy="160"
                  r="118"
                  stroke="rgba(94,168,255,0.18)"
                  strokeWidth="1"
                  strokeDasharray="4 7"
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "180px 160px" }}
                />
                <circle
                  cx="180"
                  cy="160"
                  r="64"
                  stroke="rgba(8,117,238,0.32)"
                  strokeWidth="1"
                />
              </svg>

              {/* Central glowing PI node */}
              <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#8AC4FF]/60 bg-white shadow-[0_0_44px_rgba(8,117,238,0.75)] sm:h-20 sm:w-20">
                <Image
                  src="/images/pi-mark.png"
                  alt="Praman Infotech PI emblem"
                  width={48}
                  height={48}
                  priority
                  className="h-9 w-9 object-contain sm:h-11 sm:w-11"
                />
              </div>

              {/* Floating authentic logo nodes */}
              {HERO_ORBIT_LOGOS.map((node, idx) => (
                <motion.div
                  key={node.key}
                  style={{ left: node.left, top: node.top }}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.6 }}
                  animate={
                    prefersReduced
                      ? { opacity: 1, scale: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          y: [0, idx % 2 === 0 ? -7 : 7, 0],
                        }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0.4 }
                      : {
                          opacity: { duration: 0.5, delay: 0.35 + idx * 0.07 },
                          scale: { duration: 0.5, delay: 0.35 + idx * 0.07 },
                          y: {
                            duration: 5 + idx * 0.4,
                            delay: node.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                          },
                        }
                  }
                  className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white p-2.5 shadow-[0_12px_28px_rgba(3,7,24,0.6),0_0_18px_rgba(8,117,238,0.28)] ${node.size}`}
                >
                  <TechLogo name={node.key} className="h-full w-full" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0875EE] to-transparent"
        />
      </section>

      {/* ================================================================
          2. INTERACTIVE TECHNOLOGY ECOSYSTEM (PI Central Hub)
      ================================================================= */}
      <section
        id="ecosystem"
        aria-labelledby="ecosystem-heading"
        className="relative overflow-hidden bg-[#0B1434] py-16 text-white sm:py-20 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.28)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 min-[420px]:px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#6BB4FF]">
              Interactive Map
            </p>
            <h2
              id="ecosystem-heading"
              className="mt-3 text-3xl font-extrabold tracking-[-0.036em] text-white sm:text-4xl lg:text-[46px]"
            >
              One Connected Stack.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#BAC8E2] sm:text-[16px]">
              Select or hover any layer around the PI core to explore the tools
              powering it.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
            {/* Desktop interactive radial PI hub */}
            <div className="relative mx-auto hidden h-[440px] w-[440px] lg:col-span-6 lg:block">
              <svg
                aria-hidden="true"
                viewBox="0 0 440 440"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <circle
                  cx="220"
                  cy="220"
                  r="162"
                  stroke="rgba(94,168,255,0.18)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="220"
                  cy="220"
                  r="98"
                  stroke="rgba(8,117,238,0.22)"
                  strokeWidth="1"
                />
                {ECOSYSTEM_CATEGORIES.map((cat, idx) => {
                  const pos = NODE_POSITIONS[idx];
                  const isActive = cat.id === activeId;
                  return (
                    <line
                      key={cat.id}
                      x1="220"
                      y1="220"
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isActive ? "#5EA8FF" : "rgba(148,163,184,0.26)"}
                      strokeWidth={isActive ? "2" : "1.1"}
                      strokeDasharray={isActive ? "none" : "4 5"}
                    />
                  );
                })}
              </svg>

              {/* Center PI Identity Hub */}
              <div className="absolute left-1/2 top-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#5EA8FF]/70 bg-white shadow-[0_0_52px_rgba(8,117,238,0.68)]">
                <Image
                  src="/images/pi-mark.png"
                  alt="Praman Infotech PI Core"
                  width={56}
                  height={56}
                  loading="eager"
                  className="h-12 w-12 object-contain"
                />
                <span className="mt-0.5 font-mono text-[8.5px] font-bold uppercase tracking-[0.18em] text-[#101B42]">
                  Core
                </span>
              </div>

              {/* 5 Interactive Category Orbital Nodes */}
              {ECOSYSTEM_CATEGORIES.map((cat, idx) => {
                const pos = NODE_POSITIONS[idx];
                const isActive = cat.id === activeId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onMouseEnter={() => setActiveId(cat.id)}
                    onClick={() => setActiveId(cat.id)}
                    style={{ left: pos.leftPct, top: pos.topPct }}
                    className={`absolute z-20 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-[13px] font-semibold backdrop-blur-md transition-all duration-300 ${
                      isActive
                        ? "scale-105 border-[#78BAFF] bg-[#0875EE] text-white shadow-[0_10px_30px_rgba(8,117,238,0.55)]"
                        : "border-white/18 bg-[#121F50]/90 text-[#CBD8F0] hover:border-[#5EA8FF]/55 hover:text-white"
                    }`}
                  >
                    <CategoryIcon id={cat.id} className="h-3.5 w-3.5" />
                    <span>{cat.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile touch-friendly pill selector (< lg) */}
            <div className="min-w-0 lg:hidden">
              <div className="mb-5 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#5EA8FF]/65 bg-white shadow-[0_0_32px_rgba(8,117,238,0.55)]">
                  <Image
                    src="/images/pi-mark.png"
                    alt="Praman Infotech PI emblem"
                    width={40}
                    height={40}
                    loading="eager"
                    className="h-9 w-9 object-contain"
                  />
                </div>
              </div>
              <div
                role="tablist"
                aria-label="Ecosystem categories"
                className="no-scrollbar -mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto scroll-smooth px-5 min-[420px]:-mx-6 min-[420px]:px-6"
              >
                {ECOSYSTEM_CATEGORIES.map((cat) => {
                  const isActive = cat.id === activeId;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveId(cat.id)}
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${
                        isActive
                          ? "border-[#5EA8FF] bg-[#0875EE] text-white"
                          : "border-white/18 bg-white/[0.06] text-[#CBD8F0]"
                      }`}
                    >
                      <CategoryIcon id={cat.id} className="h-3.5 w-3.5" />
                      <span>{cat.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Reveal Panel showing active category technologies */}
            <div className="min-w-0 lg:col-span-6">
              <div className="rounded-[16px] border border-white/15 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
                      <span className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#6BB4FF]">
                        <CategoryIcon id={activeCategory.id} className="h-4 w-4" />
                        Layer {activeCategory.number}
                      </span>
                      <span className="font-mono text-[12px] text-white/45">
                        {activeCategory.items.length} tools
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold tracking-[-0.028em] text-white sm:text-3xl">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[#C0CEE6]">
                      {activeCategory.summary}
                    </p>

                    {/* Floating circular logo badges inside panel (balanced 3-col grid on Frontend, no orphan) */}
                    <div
                      className={`mt-7 grid gap-5 ${
                        activeCategory.items.length >= 6
                          ? "grid-cols-3"
                          : "grid-cols-2 sm:flex sm:flex-wrap sm:gap-6"
                      }`}
                    >
                      {activeCategory.items.map((tech, idx) => (
                        <motion.div
                          key={tech.key}
                          initial={
                            prefersReduced ? false : { opacity: 0, scale: 0.85 }
                          }
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.34,
                            delay: idx * 0.05,
                            ease: EASE_PREMIUM,
                          }}
                          className="group flex flex-col items-center gap-2.5 text-center"
                        >
                          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-white p-3 shadow-[0_10px_24px_rgba(3,7,24,0.45)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_0_24px_rgba(8,117,238,0.55)] sm:h-16 sm:w-16">
                            <TechLogo name={tech.key} className="h-full w-full" />
                          </div>
                          <span className="text-[12.5px] font-medium text-[#E2EBF8]">
                            {tech.name}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. TECHNOLOGY SHOWCASE — Free-floating emblems (NO rectangular boxes)
             Desktop: varied hierarchy orb rows | Mobile: horizontal scrollers
      ================================================================= */}
      <section
        aria-label="Complete technology stack"
        className="bg-white py-16 sm:py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 min-[420px]:px-6 sm:px-8 lg:px-10">
          <div className="space-y-14 sm:space-y-16 lg:space-y-20">
            {ECOSYSTEM_CATEGORIES.map((category, catIdx) => (
              <motion.div
                key={category.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.52, ease: EASE_PREMIUM }}
                className={
                  catIdx > 0 ? "border-t border-[#E6EAF2] pt-12 sm:pt-16" : ""
                }
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-[12px] font-bold tracking-[0.14em] text-[#0875EE]">
                      {category.number}
                    </span>
                    <h2 className="mt-1.5 text-[26px] font-extrabold tracking-[-0.03em] text-[#101B42] sm:text-[32px]">
                      {category.title}
                    </h2>
                    <p className="mt-2.5 max-w-sm text-[14.5px] leading-[1.65] text-[#5F6B82]">
                      {category.summary}
                    </p>
                  </div>

                  {/* Mobile: horizontal snap-scrolling collection | Desktop: airy floating varied-scale orbs */}
                  <div className="min-w-0 lg:col-span-8">
                    <div className="no-scrollbar -mx-5 flex flex-nowrap items-end gap-5 overflow-x-auto scroll-smooth px-5 pb-2 pt-3 min-[420px]:-mx-6 min-[420px]:px-6 md:mx-0 md:flex-wrap md:overflow-visible md:gap-8 md:px-0 lg:gap-10">
                      {category.items.map((tech, itemIdx) => {
                        const isPrimary = tech.tier === "primary";
                        return (
                          <motion.div
                            key={tech.key}
                            initial={
                              prefersReduced
                                ? false
                                : { opacity: 0, scale: 0.88, y: 12 }
                            }
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.45,
                              delay: itemIdx * 0.05,
                              ease: EASE_PREMIUM,
                            }}
                            whileHover={
                              prefersReduced
                                ? undefined
                                : { y: -6, transition: { duration: 0.24 } }
                            }
                            className="group flex shrink-0 flex-col items-center gap-3 text-center"
                          >
                            <div
                              className={`relative flex items-center justify-center rounded-full border bg-gradient-to-b from-white to-[#F7FAFF] shadow-[0_10px_28px_rgba(16,27,66,0.06)] transition-all duration-300 group-hover:border-[#0875EE]/55 group-hover:shadow-[0_16px_38px_rgba(8,117,238,0.18)] ${
                                isPrimary
                                  ? "h-[78px] w-[78px] border-[#DCE5F4] p-4 sm:h-[90px] sm:w-[90px] sm:p-5"
                                  : "h-[64px] w-[64px] border-[#E6ECF5] p-3.5 sm:h-[74px] sm:w-[74px] sm:p-4"
                              }`}
                            >
                              {/* Subtle blue hover aura behind emblem */}
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-1 rounded-full bg-[#0875EE]/15 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
                              />
                              <TechLogo
                                name={tech.key}
                                className="relative h-full w-full transition-transform duration-300 group-hover:scale-110"
                              />
                            </div>
                            <span
                              className={`whitespace-nowrap font-semibold text-[#101B42] transition-colors group-hover:text-[#0875EE] ${
                                isPrimary
                                  ? "text-[13.5px] sm:text-[14.5px]"
                                  : "text-[12.5px] sm:text-[13.5px]"
                              }`}
                            >
                              {tech.name}
                            </span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          4. CREATIVE SPLIT — "Choosing the right stack. Building for the future."
      ================================================================= */}
      <section
        aria-labelledby="choosing-stack-heading"
        className="relative overflow-hidden border-t border-[#E6EAF2] bg-[#F5F8FE] py-16 sm:py-20 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 min-[420px]:px-6 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          {/* Left: Principles & verified stack facts */}
          <div className="lg:col-span-6">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#0875EE]">
              Engineering Philosophy
            </p>
            <h2
              id="choosing-stack-heading"
              className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] text-[#101B42] sm:text-4xl lg:text-[42px]"
            >
              Choosing the right stack. Building for the future.
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.68] text-[#586378]">
              We don&apos;t force every business into the same template. Each
              tool is chosen around project requirements, scalability, speed,
              and how cleanly it can be maintained after launch.
            </p>

            {/* Real factual counters derived directly from our listed stack */}
            <div className="mt-7 flex items-center gap-8 border-y border-[#DCE4F0] py-5">
              <div>
                <p className="font-mono text-3xl font-extrabold tracking-[-0.03em] text-[#0875EE]">
                  0{ECOSYSTEM_CATEGORIES.length}
                </p>
                <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#586378]">
                  Core Layers
                </p>
              </div>
              <div className="h-10 w-px bg-[#DCE4F0]" aria-hidden="true" />
              <div>
                <p className="font-mono text-3xl font-extrabold tracking-[-0.03em] text-[#101B42]">
                  {totalTechCount}
                </p>
                <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#586378]">
                  Active Technologies
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FE] text-[#0875EE]">
                      <Icon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#101B42]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.58] text-[#5F6B82]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Layered Architecture Stack Blueprint Visual */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[16px] border border-[#DCE5F4] bg-[#101B42] p-6 text-white shadow-[0_24px_60px_rgba(16,27,66,0.16)] sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-35"
              />
              <p className="relative font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6BB4FF]">
                Architecture Blueprint
              </p>

              <div className="relative mt-6 space-y-3.5">
                {STACK_BLUEPRINT_LAYERS.map((layer, idx) => (
                  <motion.div
                    key={layer.index}
                    initial={prefersReduced ? false : { opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.09,
                      ease: EASE_PREMIUM,
                    }}
                    whileHover={
                      prefersReduced ? undefined : { x: 6 }
                    }
                    className="group relative overflow-hidden rounded-xl border border-white/15 bg-white/[0.05] px-5 py-4 backdrop-blur-sm transition-colors hover:border-[#5EA8FF]/60 hover:bg-white/[0.09]"
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${layer.accent}`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[15.5px] font-bold text-white">
                        {layer.label}
                      </span>
                      <span className="font-mono text-[11.5px] font-bold text-[#6BB4FF]">
                        {layer.index}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[12px] text-[#B8C7E5]">
                      {layer.tools}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          5. PREMIUM DARK FINAL CTA
      ================================================================= */}
      <section className="relative overflow-hidden bg-[#070D21] py-20 text-white sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0875EE] to-transparent opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.34)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl px-5 pt-2 text-center sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-[-0.036em] text-white sm:text-5xl">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[#BFCDE6] sm:text-[18px]">
            Let&apos;s choose the right technology and build something great.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="btn-lift group inline-flex items-center gap-2 rounded-sm bg-[#0875EE] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_12px_32px_rgba(8,117,238,0.42)] hover:bg-[#2389FF]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
