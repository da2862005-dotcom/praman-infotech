"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";
import { EASE_PREMIUM } from "./MotionProvider";

/** Varied editorial grid spans on "All Projects" view (never identical cards) */
const ALL_VIEW_LAYOUT: Array<{ span: string; aspect: string; sizes: string }> = [
  {
    span: "lg:col-span-7",
    aspect: "aspect-[16/10]",
    sizes: "(max-width: 1024px) 100vw, 58vw",
  },
  {
    span: "lg:col-span-5",
    aspect: "aspect-[16/10] lg:aspect-[16/11]",
    sizes: "(max-width: 1024px) 100vw, 42vw",
  },
  {
    span: "md:col-span-2 lg:col-span-12",
    aspect: "aspect-[16/10] lg:aspect-[21/9]",
    sizes: "(max-width: 1024px) 100vw, 90vw",
  },
];

export function PortfolioGrid() {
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

  const isAll = activeFilter === "All Projects";
  const filtered = isAll
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) =>
        p.filterCategories.includes(activeFilter)
      );

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2 border-b border-[#E6EAF2] pb-5"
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
              className={`relative rounded-sm px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-200 sm:px-4 sm:text-[14px] ${
                isActive
                  ? "text-white"
                  : "text-[#6B7280] hover:bg-[#F6F8FC] hover:text-[#101A40]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="portfolio-filter-pill"
                  transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                  className="absolute inset-0 rounded-sm bg-[#101A40]"
                />
              )}
              <span className="relative z-10">{filter}</span>
            </button>
          );
        })}
      </div>

      {/* Editorial Asymmetric Grid */}
      <motion.div
        layout
        className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-12 lg:grid-cols-12"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => {
            const preset = isAll
              ? ALL_VIEW_LAYOUT[index % ALL_VIEW_LAYOUT.length]
              : {
                  span: "lg:col-span-6",
                  aspect: "aspect-[16/10]",
                  sizes: "(max-width: 1024px) 100vw, 50vw",
                };

            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: EASE_PREMIUM }}
                className={`group flex flex-col ${preset.span}`}
              >
                {/* Live screenshot preview */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative block w-full overflow-hidden rounded-md border border-[#E2E8F2] bg-[#F2F5FA] text-left shadow-[0_10px_30px_rgba(16,26,64,0.05)] transition-all duration-300 hover:border-[#0868E8]/45 hover:shadow-[0_18px_42px_rgba(16,26,64,0.10)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0868E8] focus-visible:ring-offset-2"
                >
                  <ProjectVisual
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    aspectClass={preset.aspect}
                    sizes={preset.sizes}
                    priority={index < 2}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-white/95 text-[#101A40] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>

                {/* Meta row */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0868E8]">
                    {project.category}
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#94A3B8]">
                    {project.number}
                  </span>
                </div>

                {/* Title & description */}
                <h2 className="mt-2 text-[23px] font-bold tracking-[-0.025em] text-[#101A40] transition-colors group-hover:text-[#0868E8] sm:text-[26px]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left focus:outline-none focus-visible:underline"
                  >
                    {project.title}
                  </button>
                </h2>
                <p className="mt-2 max-w-2xl flex-1 text-[14.5px] leading-[1.65] text-[#777777]">
                  {project.description}
                </p>

                {/* Feature snippet pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.features.slice(0, 3).map((feature) => (
                    <span
                      key={feature}
                      className="rounded-sm border border-[#E6EAF2] bg-[#F6F8FC] px-2.5 py-1 text-[11.5px] font-medium text-[#101A40]/85"
                    >
                      {feature}
                    </span>
                  ))}
                  {project.features.length > 3 && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="rounded-sm px-2 py-1 text-[11.5px] font-semibold text-[#0868E8] hover:underline"
                    >
                      +{project.features.length - 3} more
                    </button>
                  )}
                </div>

                {/* Action row */}
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#EDF1F7] pt-4">
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lift group/link inline-flex items-center gap-1.5 rounded-sm bg-[#101A40] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-[#0868E8]"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="editorial-link text-[13.5px] font-semibold text-[#101A40]"
                  >
                    <span>Project Details</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B122E]/68 p-4 backdrop-blur-sm sm:p-6"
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
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md border border-[#E6EAF2] bg-white shadow-[0_32px_80px_rgba(11,18,46,0.34)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E6EAF2] bg-white/95 text-[#101A40] shadow-sm transition-colors hover:border-[#0868E8] hover:text-[#0868E8] sm:right-4 sm:top-4"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden border-b border-[#E6EAF2]">
                <ProjectVisual
                  src={selectedProject.screenshot}
                  alt={selectedProject.screenshotAlt}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0868E8]">
                    {selectedProject.category}
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#94A3B8]">
                    PROJECT {selectedProject.number}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-extrabold tracking-[-0.028em] text-[#101A40] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-[15.5px] leading-[1.68] text-[#5F6B82]">
                  {selectedProject.overview}
                </p>

                <div className="mt-6 border-t border-[#EDF1F7] pt-5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#777777]">
                    Key Features
                  </p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {selectedProject.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-snug text-[#101A40]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0868E8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-3 border-t border-[#EDF1F7] pt-6 sm:flex-row sm:items-center">
                  <a
                    href={selectedProject.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-lift inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0868E8] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#0653BC] sm:w-auto"
                  >
                    <span>Visit Live Website</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      selectedProject.serviceQuery
                    )}`}
                    onClick={() => setSelectedProject(null)}
                    className="btn-lift inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#101A40]/20 bg-white px-5 py-3 text-[14.5px] font-semibold text-[#101A40] hover:border-[#101A40] hover:bg-[#F6F8FC] sm:w-auto"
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
