"use client";

import { useRef, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Activity, Code2, Globe, Layers } from "lucide-react";
import { EASE_PREMIUM } from "./MotionProvider";

const MINI_BARS = [42, 68, 52, 90, 74];

/**
 * Original interactive 3D-inspired digital object built with CSS 3D,
 * counter-rotating orbital SVG rings, and layered glass UI parallax.
 * Represents connected systems, modern engineering, and digital growth.
 */
export function StudioOrbitalObject() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spx = useSpring(px, { stiffness: 120, damping: 18 });
  const spy = useSpring(py, { stiffness: 120, damping: 18 });

  // Multi-depth parallax transforms
  const coreRotateY = useTransform(spx, [-0.5, 0.5], [-16, 16]);
  const coreRotateX = useTransform(spy, [-0.5, 0.5], [14, -14]);
  const backX = useTransform(spx, [-0.5, 0.5], [-10, 10]);
  const backY = useTransform(spy, [-0.5, 0.5], [-8, 8]);
  const frontX = useTransform(spx, [-0.5, 0.5], [16, -16]);
  const frontY = useTransform(spy, [-0.5, 0.5], [12, -12]);
  const midX = useTransform(spx, [-0.5, 0.5], [10, -10]);
  const midY = useTransform(spy, [-0.5, 0.5], [-10, 10]);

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
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
      className="relative mx-auto flex h-[280px] w-full max-w-[460px] select-none items-center justify-center sm:h-[360px] lg:h-[460px] lg:max-w-[520px]"
    >
      {/* Core electric-blue atmospheric halo */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.09, 1], opacity: [0.55, 0.85, 0.55] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute h-[210px] w-[210px] rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.52)_0%,rgba(46,143,255,0.16)_46%,transparent_72%)] blur-2xl sm:h-[290px] sm:w-[290px] lg:h-[340px] lg:w-[340px]"
      />

      {/* Orbital Precision SVG Rings (back depth layer) */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: backX, y: backY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 420 420"
          fill="none"
          className="h-full w-full opacity-90"
        >
          <defs>
            <linearGradient id="orb-ring-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6BB4FF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#0875EE" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8AC4FF" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="orb-ring-2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E8FFF" stopOpacity="0.75" />
              <stop offset="60%" stopColor="#0875EE" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#5EA8FF" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* Outer tilted elliptical orbit */}
          <motion.g
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "210px 210px" }}
          >
            <ellipse
              cx="210"
              cy="210"
              rx="168"
              ry="74"
              transform="rotate(-24 210 210)"
              stroke="url(#orb-ring-1)"
              strokeWidth="1.2"
            />
            <circle cx="362" cy="144" r="4.5" fill="#78BAFF" />
            <circle cx="58" cy="276" r="3" fill="#0875EE" />
          </motion.g>

          {/* Counter-rotating precision orbit */}
          <motion.g
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "210px 210px" }}
          >
            <ellipse
              cx="210"
              cy="210"
              rx="142"
              ry="118"
              transform="rotate(28 210 210)"
              stroke="url(#orb-ring-2)"
              strokeWidth="1"
              strokeDasharray="5 6"
            />
            <circle cx="298" cy="116" r="3.5" fill="#4DA6FF" />
          </motion.g>

          {/* Subtle equatorial ring */}
          <circle
            cx="210"
            cy="210"
            r="96"
            stroke="rgba(120,186,255,0.22)"
            strokeWidth="1"
          />
          <circle
            cx="210"
            cy="210"
            r="192"
            stroke="rgba(94,168,255,0.10)"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
        </svg>
      </motion.div>

      {/* CENTRAL 3D-INSPIRED CONNECTED GLASS MONOLITH */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateY: coreRotateY,
                rotateX: coreRotateX,
                transformStyle: "preserve-3d",
              }
        }
        initial={prefersReduced ? false : { opacity: 0, scale: 0.86 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.25, ease: EASE_PREMIUM }}
        className="relative flex h-[156px] w-[156px] items-center justify-center sm:h-[200px] sm:w-[200px] lg:h-[230px] lg:w-[230px]"
      >
        {/* Outer rotating wire-frame geometric diamond plane */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { rotateZ: [45, 405] }
          }
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 rounded-2xl border border-[#5EA8FF]/35 bg-[#0875EE]/[0.06] shadow-[inset_0_0_28px_rgba(8,117,238,0.28)] backdrop-blur-sm"
        />

        {/* Secondary counter-angled glass cube layer */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { rotateZ: [0, -360] }
          }
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute inset-7 rounded-2xl border border-[#8AC4FF]/45 bg-gradient-to-br from-[#0F2461]/80 via-[#0875EE]/22 to-[#070E25]/85 shadow-[0_22px_50px_rgba(8,117,238,0.34)] backdrop-blur-md"
        />

        {/* Inner glowing electric-blue nucleus */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.08, 1] }
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#98CEFF]/60 bg-gradient-to-br from-[#2B8CFF] via-[#0875EE] to-[#0B3B95] shadow-[0_0_46px_rgba(8,117,238,0.72),inset_0_1px_1px_rgba(255,255,255,0.45)] sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        >
          <Layers
            className="h-7 w-7 text-white sm:h-9 sm:w-9 lg:h-10 lg:w-10"
            strokeWidth={1.6}
          />
        </motion.div>
      </motion.div>

      {/* FLOATING GLASS CARD 1 — Top-left: Web Systems */}
      <motion.div
        style={prefersReduced ? undefined : { x: midX, y: midY }}
        initial={prefersReduced ? false : { opacity: 0, x: -20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.72, delay: 0.45, ease: EASE_PREMIUM }}
        className="absolute left-0 top-4 z-20 sm:left-2 sm:top-9 lg:-left-2 lg:top-14"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2.5 rounded-xl border border-white/16 bg-[#0E1A44]/82 px-3 py-2 shadow-[0_16px_36px_rgba(3,7,24,0.58)] backdrop-blur-xl sm:px-3.5 sm:py-2.5"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0875EE]/28 text-[#78BAFF] sm:h-8 sm:w-8">
            <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.8} />
          </span>
          <div className="pr-1">
            <p className="text-[10px] font-bold leading-tight text-white sm:text-[11.5px]">
              Web Systems
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[8.5px] font-medium text-[#9BB4DD] sm:text-[9.5px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              Fast &amp; Responsive
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* FLOATING GLASS CARD 2 — Top-right: Growth / UI Telemetry */}
      <motion.div
        style={prefersReduced ? undefined : { x: frontX, y: frontY }}
        initial={prefersReduced ? false : { opacity: 0, x: 20, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.72, delay: 0.56, ease: EASE_PREMIUM }}
        className="absolute right-0 top-12 z-20 sm:right-2 sm:top-20 lg:right-0 lg:top-24"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
          transition={{
            duration: 6.2,
            delay: 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-[106px] rounded-xl border border-white/16 bg-[#0E1A44]/85 p-2.5 shadow-[0_18px_40px_rgba(3,7,24,0.62)] backdrop-blur-xl sm:w-[132px] sm:p-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#9BB4DD] sm:text-[9.5px]">
              Growth
            </span>
            <Activity className="h-3 w-3 text-[#6BB4FF]" />
          </div>
          <div className="mt-2 flex h-9 items-end gap-1 sm:h-11 sm:gap-1.5">
            {MINI_BARS.map((h, i) => (
              <motion.span
                key={i}
                animate={
                  prefersReduced
                    ? undefined
                    : { scaleY: [0.8, 1, 0.8] }
                }
                transition={{
                  duration: 2.6 + i * 0.25,
                  delay: i * 0.14,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ height: `${h}%`, transformOrigin: "bottom" }}
                className={`flex-1 rounded-t-sm ${
                  i >= 3
                    ? "bg-gradient-to-t from-[#0875EE] to-[#87C6FF]"
                    : "bg-white/22"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* FLOATING GLASS CARD 3 — Bottom: Connected Apps & APIs */}
      <motion.div
        style={prefersReduced ? undefined : { x: frontX, y: midY }}
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.66, ease: EASE_PREMIUM }}
        className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 sm:bottom-6 lg:bottom-10 lg:left-[18%] lg:translate-x-0"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{
            duration: 6.8,
            delay: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="flex items-center gap-2.5 whitespace-nowrap rounded-xl border border-[#5EA8FF]/35 bg-gradient-to-r from-[#0B1E54]/92 to-[#0A2C74]/88 px-3.5 py-2.5 shadow-[0_18px_40px_rgba(8,117,238,0.34)] backdrop-blur-xl sm:gap-3 sm:px-4"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0875EE] text-white shadow-[0_6px_16px_rgba(8,117,238,0.5)] sm:h-8 sm:w-8">
            <Code2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.9} />
          </span>
          <div>
            <p className="text-[10.5px] font-bold text-white sm:text-[12px]">
              Connected Apps &amp; APIs
            </p>
            <p className="font-mono text-[8.5px] text-[#8AC4FF] sm:text-[9.5px]">
              DESIGN · BUILD · LAUNCH
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
