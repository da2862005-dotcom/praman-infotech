"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Code2, PenTool, Rocket, Search } from "lucide-react";
import { EASE_PREMIUM } from "./MotionProvider";

interface Stage {
  number: string;
  label: string;
  description: string;
  icon: "search" | "pen" | "code" | "rocket";
}

const STAGES: Stage[] = [
  {
    number: "01",
    label: "DISCOVER",
    description:
      "We understand your business goals, target audience, requirements and project vision before starting.",
    icon: "search",
  },
  {
    number: "02",
    label: "DESIGN",
    description:
      "We create thoughtful layouts and user-friendly interfaces that bring your vision to life.",
    icon: "pen",
  },
  {
    number: "03",
    label: "DEVELOP",
    description:
      "We build fast, responsive and reliable digital solutions using modern technologies.",
    icon: "code",
  },
  {
    number: "04",
    label: "DELIVER",
    description:
      "We test, optimize and launch your project, ensuring everything works smoothly.",
    icon: "rocket",
  },
];

function StageIcon({
  name,
  active,
}: {
  name: Stage["icon"];
  active: boolean;
}) {
  const iconClass = `h-4.5 w-4.5 transition-transform duration-300 ${
    active
      ? name === "rocket"
        ? "translate-x-0.5 -translate-y-0.5 scale-105"
        : name === "pen"
        ? "-rotate-12 scale-105"
        : name === "search"
        ? "rotate-6 scale-105"
        : "scale-110"
      : ""
  }`;

  switch (name) {
    case "search":
      return <Search className={iconClass} strokeWidth={1.9} />;
    case "pen":
      return <PenTool className={iconClass} strokeWidth={1.9} />;
    case "code":
      return <Code2 className={iconClass} strokeWidth={1.9} />;
    case "rocket":
      return <Rocket className={iconClass} strokeWidth={1.9} />;
  }
}

export function WorkProcessShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const lineScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);
  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="work-process"
      aria-labelledby="work-process-heading"
      className="relative overflow-hidden border-t border-[#E6EAF2] bg-gradient-to-b from-[#F5F9FF] via-white to-[#F7FAFF] py-16 sm:py-22 lg:py-28"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-dots opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_20%,transparent_82%)]"
      />

      {/* Soft electric-blue ambient halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[720px] max-w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.10)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 min-[420px]:px-6 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.54, ease: EASE_PREMIUM }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CFE0FA] bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0875EE] shadow-[0_4px_14px_rgba(8,117,238,0.08)] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0875EE]" />
            <span>Our Work Process</span>
          </div>

          <h2
            id="work-process-heading"
            className="mt-5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.036em] text-[#101B42] sm:text-4xl lg:text-[48px]"
          >
            From Idea to <span className="text-[#0875EE]">Launch.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-[1.68] text-[#5B667D] sm:text-[17px]">
            Every great digital product starts with an idea. Here&apos;s how we
            turn yours into reality.
          </p>
        </motion.div>

        {/* ================================================================
            DESKTOP HORIZONTAL INTERACTIVE TIMELINE (>= lg)
        ================================================================= */}
        <div className="relative mt-16 hidden lg:block">
          {/* Connecting track spanning centers of step 01 to step 04 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[36px] z-0 h-[2px] overflow-hidden rounded-full bg-[#DDE6F4]"
          >
            <motion.div
              style={
                prefersReduced
                  ? { scaleX: 1, transformOrigin: "0% 50%" }
                  : { scaleX: lineScaleX, transformOrigin: "0% 50%" }
              }
              className="h-full w-full bg-gradient-to-r from-[#0875EE] via-[#4DA6FF] to-[#101B42]"
            />
          </div>

          {/* Travelling glowing blue particle along desktop line */}
          {!prefersReduced && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[32px] z-[5] h-[10px]"
            >
              <motion.span
                animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  repeatDelay: 0.4,
                }}
                className="absolute h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-[#0875EE] shadow-[0_0_16px_4px_rgba(8,117,238,0.65)]"
              />
            </div>
          )}

          <ol className="relative z-10 grid grid-cols-4 gap-6">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.li
                  key={stage.number}
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.12,
                    ease: EASE_PREMIUM,
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex cursor-pointer flex-col items-center text-center"
                >
                  {/* Glass-style numbered circle */}
                  <div className="relative flex h-[74px] w-[74px] items-center justify-center">
                    <span
                      aria-hidden="true"
                      className={`absolute -inset-2 rounded-full bg-[#0875EE]/20 blur-md transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-70"
                      }`}
                    />
                    <div
                      className={`relative flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 font-mono text-[19px] font-extrabold backdrop-blur-md transition-all duration-300 ${
                        isActive
                          ? "scale-105 border-[#0875EE] bg-[#0875EE] text-white shadow-[0_14px_32px_rgba(8,117,238,0.38)]"
                          : "border-[#DCE5F4] bg-white/95 text-[#0875EE] shadow-[0_8px_24px_rgba(16,27,66,0.06)] group-hover:border-[#0875EE]/60"
                      }`}
                    >
                      {stage.number}
                    </div>
                  </div>

                  {/* Stage Card */}
                  <div
                    className={`mt-7 flex h-full w-full flex-col items-center rounded-[16px] border p-6 transition-all duration-300 group-hover:-translate-y-1.5 ${
                      isActive
                        ? "border-[#0875EE]/45 bg-white shadow-[0_18px_44px_rgba(8,117,238,0.12)]"
                        : "border-[#E2E8F2] bg-white/85 shadow-[0_6px_20px_rgba(16,27,66,0.04)] hover:border-[#0875EE]/35"
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                        isActive
                          ? "border-[#0875EE]/30 bg-[#EAF3FF] text-[#0875EE]"
                          : "border-[#E6ECF5] bg-[#F7FAFF] text-[#101B42] group-hover:bg-[#EAF3FF] group-hover:text-[#0875EE]"
                      }`}
                    >
                      <StageIcon name={stage.icon} active={isActive} />
                    </span>

                    <h3 className="mt-4 text-[17px] font-extrabold tracking-[0.06em] text-[#101B42]">
                      {stage.label}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5F6B82]">
                      {stage.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* ================================================================
            MOBILE & TABLET VERTICAL ANIMATED TIMELINE (< lg)
        ================================================================= */}
        <div className="relative mt-12 lg:hidden">
          {/* Vertical connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[27px] top-6 z-0 w-[2px] overflow-hidden rounded-full bg-[#DDE6F4]"
          >
            <motion.div
              style={
                prefersReduced
                  ? { scaleY: 1, transformOrigin: "50% 0%" }
                  : { scaleY: lineScaleY, transformOrigin: "50% 0%" }
              }
              className="h-full w-full bg-gradient-to-b from-[#0875EE] via-[#4DA6FF] to-[#101B42]"
            />
          </div>

          <ol className="relative z-10 space-y-6">
            {STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.li
                  key={stage.number}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: EASE_PREMIUM,
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className="relative flex items-start gap-4 sm:gap-5"
                >
                  {/* Numbered glass circle aligned cleanly on vertical rail */}
                  <div className="relative shrink-0">
                    <span
                      aria-hidden="true"
                      className={`absolute -inset-1.5 rounded-full bg-[#0875EE]/22 blur-md transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div
                      className={`relative flex h-[56px] w-[56px] items-center justify-center rounded-full border-2 font-mono text-[15px] font-extrabold backdrop-blur-md transition-all duration-300 ${
                        isActive
                          ? "border-[#0875EE] bg-[#0875EE] text-white shadow-[0_10px_24px_rgba(8,117,238,0.36)]"
                          : "border-[#DCE5F4] bg-white text-[#0875EE] shadow-[0_6px_18px_rgba(16,27,66,0.06)]"
                      }`}
                    >
                      {stage.number}
                    </div>
                  </div>

                  {/* Stage content card */}
                  <div
                    className={`min-w-0 flex-1 rounded-[16px] border bg-white p-5 transition-all duration-300 ${
                      isActive
                        ? "border-[#0875EE]/45 shadow-[0_14px_34px_rgba(8,117,238,0.11)]"
                        : "border-[#E2E8F2] shadow-[0_6px_18px_rgba(16,27,66,0.04)]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isActive
                            ? "border-[#0875EE]/30 bg-[#EAF3FF] text-[#0875EE]"
                            : "border-[#E6ECF5] bg-[#F7FAFF] text-[#101B42]"
                        }`}
                      >
                        <StageIcon name={stage.icon} active={isActive} />
                      </span>
                      <h3 className="text-[16px] font-extrabold tracking-[0.06em] text-[#101B42]">
                        {stage.label}
                      </h3>
                    </div>

                    <p className="mt-3 text-[14px] leading-[1.62] text-[#5F6B82]">
                      {stage.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
