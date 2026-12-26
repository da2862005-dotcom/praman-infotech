"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Code2, Smartphone, TrendingUp } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { EASE_PREMIUM } from "./MotionProvider";

const SHOWCASE_PROJECTS = PORTFOLIO_PROJECTS.filter(
  (p) => p.visualMode === "screenshot" && p.websiteUrl
);

const AMBIENT_DOTS = [
  { left: "6%", top: "14%", size: 3 },
  { left: "92%", top: "24%", size: 3.5 },
  { left: "10%", top: "78%", size: 2.5 },
  { left: "88%", top: "76%", size: 3 },
];

export function HeroLaptopShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Subtle mouse-driven 3D rotation on desktop only
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 120, damping: 20 });
  const spy = useSpring(py, { stiffness: 120, damping: 20 });

  const tiltY = useTransform(spx, [-0.5, 0.5], [-16, -6]);
  const tiltX = useTransform(spy, [-0.5, 0.5], [7, 1]);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [prefersReduced, paused]);

  function handleMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !stageRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleLeave() {
    px.set(0);
    py.set(0);
    setPaused(false);
  }

  const activeProject = SHOWCASE_PROJECTS[activeIndex] ?? SHOWCASE_PROJECTS[0];

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleLeave}
      style={{ perspective: 1400 }}
      className="relative mx-auto flex w-full max-w-[540px] select-none flex-col items-center justify-center py-4 sm:py-6 lg:max-w-[580px] lg:py-8"
    >
      {/* Ambient electric-blue lighting halo behind laptop */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.46, 0.72, 0.46] }
        }
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.44)_0%,rgba(46,143,255,0.12)_48%,transparent_72%)] blur-3xl sm:h-[320px] sm:w-[460px]"
      />

      {/* Subtle floating background particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {AMBIENT_DOTS.map((d, i) => (
          <motion.span
            key={i}
            style={{
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
            }}
            animate={
              prefersReduced
                ? undefined
                : { y: [0, -8, 0], opacity: [0.25, 0.75, 0.25] }
            }
            transition={{
              duration: 6 + i,
              delay: i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute hidden rounded-full bg-[#78BAFF] shadow-[0_0_8px_rgba(120,186,255,0.8)] sm:block"
          />
        ))}
      </div>

      {/* FLOATING GLASS ELEMENT 1 — Top-left: Responsive Design (desktop/tablet) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, x: -16, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.65, delay: 0.42, ease: EASE_PREMIUM }}
        className="pointer-events-none absolute -left-2 top-0 z-30 hidden sm:block lg:-left-6 lg:top-2"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2 rounded-lg border border-white/18 bg-[#0D1A45]/82 px-3 py-2 shadow-[0_14px_34px_rgba(2,6,22,0.55),0_0_16px_rgba(8,117,238,0.18)] backdrop-blur-xl"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0875EE]/28 text-[#78BAFF]">
            <Smartphone className="h-3.5 w-3.5" strokeWidth={1.9} />
          </span>
          <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-[#E6EFFC]">
            Responsive Design
          </span>
        </motion.div>
      </motion.div>

      {/* FLOATING GLASS ELEMENT 2 — Top-right: Modern Web Development (desktop/tablet) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, x: 16, y: -8 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.65, delay: 0.54, ease: EASE_PREMIUM }}
        className="pointer-events-none absolute -right-2 top-10 z-30 hidden sm:block lg:-right-5 lg:top-12"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{
            duration: 6.4,
            delay: 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex items-center gap-2 rounded-lg border border-white/18 bg-[#0D1A45]/85 px-3 py-2 shadow-[0_14px_34px_rgba(2,6,22,0.55),0_0_16px_rgba(8,117,238,0.2)] backdrop-blur-xl"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0875EE]/28 text-[#78BAFF]">
            <Code2 className="h-3.5 w-3.5" strokeWidth={1.9} />
          </span>
          <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-[#E6EFFC]">
            Modern Web Dev
          </span>
        </motion.div>
      </motion.div>

      {/* FLOATING GLASS ELEMENT 3 — Bottom-right: SEO & Performance (desktop/tablet) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.66, ease: EASE_PREMIUM }}
        className="pointer-events-none absolute -right-1 bottom-16 z-30 hidden sm:block lg:-right-3 lg:bottom-20"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{
            duration: 6,
            delay: 0.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex items-center gap-2 rounded-lg border border-[#5EA8FF]/30 bg-[#0D1A45]/88 px-3 py-2 shadow-[0_14px_34px_rgba(2,6,22,0.55),0_0_18px_rgba(8,117,238,0.25)] backdrop-blur-xl"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0875EE] text-white">
            <TrendingUp className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            SEO &amp; Performance
          </span>
        </motion.div>
      </motion.div>

      {/* ================================================================
          3D METALLIC LAPTOP MOCKUP
      ================================================================= */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.82, delay: 0.22, ease: EASE_PREMIUM }}
        className="relative z-10 w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[500px]"
      >
        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  rotateY: tiltY,
                  rotateX: tiltX,
                  transformStyle: "preserve-3d",
                }
          }
          animate={
            prefersReduced
              ? undefined
              : { y: [0, -7, 0] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative mx-auto w-full"
        >
          {/* Laptop Screen Lid */}
          <div className="relative mx-auto w-[92%] rounded-t-[16px] border border-white/22 bg-gradient-to-b from-[#2E3852] via-[#171E30] to-[#0E1424] p-[6px] shadow-[0_26px_64px_rgba(2,6,22,0.72),inset_0_1px_0_rgba(255,255,255,0.28)] sm:rounded-t-[18px] sm:p-[9px]">
            {/* Metallic camera bezel notch */}
            <div
              aria-hidden="true"
              className="mx-auto mb-[4px] flex h-[6px] w-14 items-center justify-center rounded-b-md bg-[#090D18] sm:mb-[5px] sm:h-[7px] sm:w-16"
            >
              <span className="h-[3px] w-[3px] rounded-full bg-[#3B4F7A] ring-1 ring-[#1C2A4A]" />
            </div>

            {/* Active Laptop Screen Display (real portfolio screenshots) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-white/10 bg-[#0B122E] sm:rounded-[8px]">
              <AnimatePresence mode="sync" initial={false}>
                {SHOWCASE_PROJECTS.map((project, idx) => {
                  if (idx !== activeIndex) return null;
                  return (
                    <motion.div
                      key={project.id}
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 1.045 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.985 }
                      }
                      transition={{ duration: 0.65, ease: EASE_PREMIUM }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={project.screenshot}
                        alt={project.screenshotAlt}
                        fill
                        priority={idx === 0}
                        loading="eager"
                        sizes="(max-width: 640px) 320px, (max-width: 1024px) 420px, 460px"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Subtle diagonal glass reflection sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_24%,transparent_44%,transparent_100%)]"
              />
            </div>

            {/* Subtle metallic bezel inner edge glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#5EA8FF]/45 to-transparent"
            />
          </div>

          {/* Slim Anodized Aluminum Laptop Base / Deck */}
          <div className="relative mx-auto w-full">
            {/* Hinge crease */}
            <div
              aria-hidden="true"
              className="mx-auto h-[3px] w-[92%] bg-gradient-to-r from-[#0A0F1F] via-[#3A4663] to-[#0A0F1F]"
            />
            {/* Metallic lower chassis top lip */}
            <div className="relative mx-auto h-[10px] w-full rounded-b-[10px] rounded-t-[2px] border-x border-t border-white/20 bg-gradient-to-b from-[#495572] via-[#2B344B] to-[#141B2D] shadow-[0_14px_30px_rgba(2,6,22,0.85),inset_0_1px_0_rgba(255,255,255,0.42)] sm:h-[13px] sm:rounded-b-[14px]">
              {/* Center thumb notch */}
              <div
                aria-hidden="true"
                className="mx-auto h-[4px] w-16 rounded-b-md border-x border-b border-black/35 bg-[#192033] sm:h-[5px] sm:w-24"
              />
            </div>
            {/* Realistic lower chassis front edge thickness */}
            <div
              aria-hidden="true"
              className="mx-auto h-[3px] w-[96%] rounded-b-full bg-gradient-to-r from-transparent via-[#6A799C]/55 to-transparent"
            />
          </div>

          {/* Soft blue-tinted floating ground shadow */}
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-5 w-[80%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,117,238,0.34)_0%,rgba(2,6,22,0.65)_48%,transparent_76%)] blur-md"
          />
        </motion.div>
      </motion.div>

      {/* Compact live project indicator & manual switch controls */}
      <div className="relative z-20 mt-2 flex flex-wrap items-center justify-center gap-3">
        <a
          href={activeProject.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-[#D6E4FA] backdrop-blur-md transition-colors hover:border-[#0875EE]/65 hover:text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
          <span>{activeProject.title}</span>
          <ArrowUpRight className="h-3 w-3 text-[#78BAFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <div
          role="tablist"
          aria-label="Preview portfolio websites"
          className="flex items-center gap-1.5"
        >
          {SHOWCASE_PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-label={`Show ${project.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#0875EE]"
                    : "w-1.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Compact mobile-only capability caption (clean, zero clutter) */}
      <p className="relative z-20 mt-2.5 text-center font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8CA6D4] sm:hidden">
        Responsive · Modern Web · SEO
      </p>
    </div>
  );
}
