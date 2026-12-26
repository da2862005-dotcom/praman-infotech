"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock,
  Lock,
  X,
} from "lucide-react";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { EASE_PREMIUM } from "./MotionProvider";

const HERO_WORDS_LINE1 = ["Ideas", "turned"];
const HERO_WORDS_LINE2 = ["into", "experiences."];

function formatHost(url?: string): string {
  if (!url) return "client-brand";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "pramaninfotech.in";
  }
}

/** Subtle desktop-only 3D perspective tilt wrapper (disabled on touch & reduced motion) */
function TiltFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 20 });
  const sy = useSpring(my, { stiffness: 180, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-3.2, 3.2]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [2.6, -2.6]);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/** Clean architectural browser mockup framing real uncropped screenshots */
function BrowserFrame({
  project,
  dark = false,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 58vw",
}: {
  project: ProjectItem;
  dark?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const isLogo = project.visualMode === "logo";
  const host = formatHost(project.websiteUrl);

  return (
    <div
      className={`overflow-hidden rounded-[8px] border transition-colors duration-300 ${
        dark
          ? "border-white/15 bg-[#0C1434] shadow-[0_26px_64px_rgba(3,7,24,0.58)] group-hover:border-[#0875EE]/55"
          : "border-[#D8E1EF] bg-white shadow-[0_22px_54px_rgba(16,27,66,0.10)] group-hover:border-[#0875EE]/45"
      }`}
    >
      {/* Browser chrome */}
      <div
        className={`flex items-center gap-3 border-b px-3.5 py-2.5 ${
          dark
            ? "border-white/10 bg-[#121E4D]"
            : "border-[#E6ECF5] bg-[#F6F8FC]"
        }`}
      >
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span
            className={`h-2 w-2 rounded-full ${
              dark ? "bg-white/25" : "bg-[#CBD5E1]"
            }`}
          />
          <span
            className={`h-2 w-2 rounded-full ${
              dark ? "bg-white/25" : "bg-[#CBD5E1]"
            }`}
          />
          <span
            className={`h-2 w-2 rounded-full ${
              dark ? "bg-white/25" : "bg-[#CBD5E1]"
            }`}
          />
        </div>

        <div
          className={`flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[4px] px-2.5 py-1 font-mono text-[10.5px] sm:text-[11px] ${
            dark
              ? "bg-white/[0.06] text-[#B8C7E5]"
              : "border border-[#E2E8F2] bg-white text-[#5F6B82]"
          }`}
        >
          {project.websiteUrl ? (
            <Lock className="h-2.5 w-2.5 shrink-0 text-[#0875EE]" />
          ) : (
            <Clock className="h-2.5 w-2.5 shrink-0 text-[#0875EE]" />
          )}
          <span className="truncate">
            {project.websiteUrl ? host : "preview coming soon"}
          </span>
        </div>

        <div className="hidden w-8 shrink-0 sm:block" aria-hidden="true" />
      </div>

      {/* Screenshot or real verified brand mark */}
      {isLogo ? (
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-white p-8 sm:p-10">
          <div className="relative h-full w-full max-w-[190px] sm:max-w-[230px]">
            <Image
              src={project.screenshot}
              alt={project.screenshotAlt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          </div>
          <span className="absolute bottom-3 left-3 rounded-sm border border-[#DCE6F7] bg-[#F4F8FF] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0875EE]">
            Verified Client Brand
          </span>
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF2F7]">
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
          />
        </div>
      )}
    </div>
  );
}

/** Alternating dark & light full-width editorial project presentation */
function EditorialProjectBand({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const prefersReduced = useReducedMotion();
  // Distinct rhythm: 01 Light, 02 Contrasting Dark Navy, 03 Cool-Grey AI Feature, 04 Dark Slate Brand Plate
  const isDark = index % 2 === 1;
  const mediaOnLeft = index % 2 === 1;
  const isCompactBrand = project.visualMode === "logo";

  const surfaceClass = isDark
    ? "bg-[#101B42] text-white border-[#1E2E68]"
    : index === 2
    ? "bg-[#F3F6FB] text-[#101B42] border-[#DDE6F4]"
    : "bg-white text-[#101B42] border-[#E2E8F2]";

  return (
    <motion.article
      layout
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -12, scale: 0.985 }}
      transition={{ duration: 0.56, ease: EASE_PREMIUM }}
      className={`group relative overflow-hidden rounded-[10px] border transition-colors duration-300 lg:rounded-[12px] ${surfaceClass} ${
        isDark
          ? "hover:border-[#0875EE]/60"
          : "hover:border-[#0875EE]/45"
      }`}
    >
      {/* Subtle architectural background for dark navy showcase bands */}
      {isDark && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-35 [mask-image:radial-gradient(ellipse_75%_80%_at_25%_30%,#000_15%,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.28)_0%,transparent_70%)] blur-3xl"
          />
        </>
      )}

      {/* Subtle electric-blue accent line along top edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0875EE] via-[#5EA8FF] to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 ${
          index === 0 ? "scale-x-100 lg:scale-x-0" : ""
        }`}
      />

      <div
        className={`relative grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-12 ${
          isCompactBrand ? "lg:p-10" : "lg:p-12"
        }`}
      >
        {/* Browser Frame Column */}
        <div
          className={`lg:col-span-7 ${
            mediaOnLeft ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <TiltFrame>
            <button
              type="button"
              onClick={() => onSelect(project)}
              aria-label={`Open details for ${project.title}`}
              className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0875EE] focus-visible:ring-offset-4"
            >
              <BrowserFrame
                project={project}
                dark={isDark}
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 56vw"
              />
            </button>
          </TiltFrame>
        </div>

        {/* Editorial Copy Column */}
        <div
          className={`flex flex-col lg:col-span-5 ${
            mediaOnLeft ? "lg:order-2" : "lg:order-1"
          }`}
        >
          {/* Meta row: Category + Index */}
          <div className="flex items-center justify-between gap-4 border-b pb-4 border-current/12">
            <span
              className={`text-[11px] font-semibold uppercase tracking-[0.18em] sm:text-[11.5px] ${
                isDark ? "text-[#6BB4FF]" : "text-[#0875EE]"
              }`}
            >
              {project.category}
            </span>
            <span
              className={`font-mono text-[13px] font-bold tracking-[0.08em] ${
                isDark ? "text-white/45" : "text-[#101B42]/35"
              }`}
            >
              {project.number}
            </span>
          </div>

          {/* Animated Project Title */}
          <h2
            className={`mt-5 text-[28px] font-extrabold leading-[1.1] tracking-[-0.032em] transition-transform duration-300 group-hover:translate-x-1 sm:text-[34px] lg:text-[40px] ${
              isDark
                ? "text-white group-hover:text-[#78BAFF]"
                : "text-[#101B42] group-hover:text-[#0875EE]"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left focus:outline-none focus-visible:underline"
            >
              {project.title}
            </button>
          </h2>

          {/* Description */}
          <p
            className={`mt-3.5 text-[15px] leading-[1.68] sm:text-[15.5px] ${
              isDark ? "text-[#C0CEE6]" : "text-[#586378]"
            }`}
          >
            {project.description}
          </p>

          {/* Compact feature tags */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.features.slice(0, 4).map((feature) => (
              <span
                key={feature}
                className={`rounded-sm border px-2.5 py-1 text-[11.5px] font-medium ${
                  isDark
                    ? "border-white/15 bg-white/[0.06] text-[#D8E4F8]"
                    : "border-[#DCE4F0] bg-white/90 text-[#101B42]"
                }`}
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-4 pt-1">
            {project.websiteUrl ? (
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-lift group/cta inline-flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-[14px] font-semibold transition-colors sm:w-auto ${
                  isDark
                    ? "bg-[#0875EE] text-white hover:bg-[#2389FF]"
                    : "bg-[#101B42] text-white hover:bg-[#0875EE]"
                }`}
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
              </a>
            ) : (
              <span
                className={`inline-flex w-full items-center justify-center gap-2 rounded-sm border px-5 py-3 text-[13.5px] font-semibold sm:w-auto ${
                  isDark
                    ? "border-[#5EA8FF]/35 bg-[#0875EE]/15 text-[#8AC4FF]"
                    : "border-[#CFE0FA] bg-[#F2F7FF] text-[#0875EE]"
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>Live Link Coming Soon</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => onSelect(project)}
              className={`editorial-link mx-auto text-[13.5px] font-semibold sm:mx-0 ${
                isDark ? "text-white/90" : "text-[#101B42]"
              }`}
            >
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function PortfolioShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const filtered =
    activeFilter === "All Projects"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) =>
          p.filterCategories.includes(activeFilter)
        );

  function scrollToWork() {
    document
      .getElementById("work-showcase")
      ?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  }

  return (
    <div className="overflow-x-clip">
      {/* ================================================================
          PORTFOLIO HERO — Deep navy (#101B42) independent studio entrance
      ================================================================= */}
      <section
        aria-labelledby="portfolio-hero-heading"
        className="relative overflow-hidden bg-[#101B42] text-white"
      >
        {/* Fine architectural technical grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-45 [mask-image:radial-gradient(ellipse_85%_75%_at_60%_38%,#000_20%,transparent_84%)]"
        />

        {/* Restrained electric-blue radial ambient light */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.07, 1], opacity: [0.38, 0.56, 0.38] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-28 h-[420px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.34)_0%,rgba(94,168,255,0.06)_46%,transparent_72%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-12 min-[420px]:px-6 sm:px-8 sm:pb-16 sm:pt-16 lg:px-10 lg:pb-20 lg:pt-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              {/* Small selected-work indicator */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#78BAFF]"
              >
                <span className="h-[1.5px] w-6 bg-[#0875EE]" />
                <span>Selected Work</span>
                <span className="font-mono text-white/40">
                  / 0{PORTFOLIO_PROJECTS.length}
                </span>
              </motion.div>

              {/* Editorial animated headline */}
              <h1
                id="portfolio-hero-heading"
                className="mt-5 text-[38px] font-extrabold leading-[1.03] tracking-[-0.04em] text-white min-[390px]:text-[44px] sm:mt-6 sm:text-[62px] lg:text-[76px]"
              >
                <span className="flex flex-wrap gap-x-[0.24em] overflow-hidden pb-[0.06em]">
                  {HERO_WORDS_LINE1.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={
                        prefersReduced ? false : { y: "110%", opacity: 0 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.06 + idx * 0.08,
                        ease: EASE_PREMIUM,
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
                <span className="flex flex-wrap gap-x-[0.24em] overflow-hidden pb-[0.08em]">
                  {HERO_WORDS_LINE2.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={
                        prefersReduced ? false : { y: "110%", opacity: 0 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.68,
                        delay: 0.2 + idx * 0.08,
                        ease: EASE_PREMIUM,
                      }}
                      className={
                        idx === 1
                          ? "bg-gradient-to-r from-[#5BA8FF] via-[#0875EE] to-[#8AC4FF] bg-clip-text text-transparent"
                          : "text-white"
                      }
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.56,
                  delay: 0.38,
                  ease: EASE_PREMIUM,
                }}
                className="mt-5 max-w-xl text-[15.5px] leading-[1.68] text-[#BFCDE6] sm:mt-6 sm:text-[18.5px]"
              >
                A collection of digital products, websites and experiences
                we&apos;ve built to help businesses move forward.
              </motion.p>
            </div>

            {/* Smooth scroll-down indicator */}
            <div className="lg:col-span-3 lg:flex lg:justify-end">
              <motion.button
                type="button"
                onClick={scrollToWork}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.48, ease: EASE_PREMIUM }}
                className="group inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#9BB4DD] transition-colors hover:text-white"
              >
                <span>Scroll to work</span>
                <motion.span
                  animate={
                    prefersReduced ? undefined : { y: [0, 4, 0] }
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-colors group-hover:border-[#0875EE] group-hover:bg-[#0875EE]"
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Crisp electric-blue horizon divider */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0875EE] to-transparent"
        />
      </section>

      {/* ================================================================
          FILTER BAR & EDITORIAL ALTERNATING SHOWCASE
      ================================================================= */}
      <section
        id="work-showcase"
        aria-label="Project showcase"
        className="scroll-mt-16 bg-white pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pb-28 lg:pt-16"
      >
        <div className="mx-auto max-w-7xl px-5 min-[420px]:px-6 sm:px-8 lg:px-10">
          {/* Premium Animated Category Navigation */}
          <div className="flex flex-col gap-3 border-b border-[#E4EAF3] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="no-scrollbar -mx-5 flex flex-nowrap items-center gap-2 overflow-x-auto scroll-smooth px-5 min-[420px]:-mx-6 min-[420px]:px-6 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {PORTFOLIO_FILTERS.map((filter) => {
                const isActive = filter === activeFilter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative shrink-0 whitespace-nowrap rounded-sm border px-4 py-2 text-[13px] font-semibold transition-colors duration-200 sm:text-[13.5px] ${
                      isActive
                        ? "border-transparent text-white"
                        : "border-[#DCE4F0] bg-[#F8FAFD] text-[#586378] hover:border-[#101B42]/30 hover:text-[#101B42]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="studio-portfolio-filter"
                        transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                        className="absolute inset-0 rounded-sm bg-[#101B42]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>

            <p className="hidden font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8] sm:block">
              Showing {filtered.length} of {PORTFOLIO_PROJECTS.length}
            </p>
          </div>

          {/* Alternating Full-Width Editorial Project Bands */}
          <motion.div
            layout
            className="mt-8 space-y-6 sm:mt-10 sm:space-y-8 lg:mt-12 lg:space-y-10"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, index) => (
                <EditorialProjectBand
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          PROJECT DETAILS MODAL (browser-framed)
      ================================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#09102A]/72 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: EASE_PREMIUM }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[10px] border border-[#E2E8F2] bg-white shadow-[0_32px_80px_rgba(9,16,42,0.42)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE4F0] bg-white/95 text-[#101B42] shadow-sm transition-colors hover:border-[#0875EE] hover:text-[#0875EE] sm:right-4 sm:top-4"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="border-b border-[#E6ECF5] bg-[#F4F7FC] p-4 sm:p-6">
                <BrowserFrame
                  project={selectedProject}
                  sizes="(max-width: 768px) 100vw, 720px"
                />
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#0875EE]">
                    {selectedProject.category}
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#94A3B8]">
                    PROJECT {selectedProject.number}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-extrabold tracking-[-0.03em] text-[#101B42] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.68] text-[#586378] sm:text-[15.5px]">
                  {selectedProject.overview}
                </p>

                <div className="mt-6 border-t border-[#EDF1F7] pt-5">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#777777]">
                    Key Features
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {selectedProject.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-snug text-[#101B42]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0875EE]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-3 border-t border-[#EDF1F7] pt-6 sm:flex-row sm:items-center">
                  {selectedProject.websiteUrl ? (
                    <a
                      href={selectedProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-lift inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0875EE] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#065CC2] sm:w-auto"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#CFE0FA] bg-[#F2F7FF] px-5 py-3 text-[14px] font-semibold text-[#0875EE] sm:w-auto">
                      <Clock className="h-4 w-4" />
                      <span>Website Link Coming Soon</span>
                    </span>
                  )}
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      selectedProject.serviceQuery
                    )}`}
                    onClick={() => setSelectedProject(null)}
                    className="btn-lift inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#101B42]/20 bg-white px-5 py-3 text-[14.5px] font-semibold text-[#101B42] hover:border-[#101B42] hover:bg-[#F6F8FC] sm:w-auto"
                  >
                    <span>Build Something Similar</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
