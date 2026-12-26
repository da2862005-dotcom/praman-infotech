"use client";

import { motion } from "framer-motion";
import { EASE_PREMIUM } from "./MotionProvider";

/**
 * Custom abstract 3D-inspired electric-blue technology sculpture.
 * Layered architectural glass planes, luminous blue gradient ribbons,
 * and floating interface geometry tuned to the Praman Infotech logo identity.
 */
export function HeroVisual() {
  return (
    <div
      className="relative mx-auto aspect-[5/4] w-full max-w-[320px] select-none sm:max-w-[440px] lg:ml-auto lg:mr-0 lg:max-w-[560px]"
      aria-hidden="true"
    >
      {/* Layered ambient blue light field */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.55, 0.78, 0.55] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(8,104,232,0.22)_0%,rgba(46,143,255,0.08)_42%,transparent_72%)] blur-2xl"
      />
      <motion.div
        animate={{ x: [0, 8, 0], y: [0, -6, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[4%] top-[8%] h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(16,26,64,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <motion.svg
        viewBox="0 0 640 500"
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_PREMIUM }}
        className="relative h-full w-full drop-shadow-[0_28px_60px_rgba(16,26,64,0.10)]"
      >
        <defs>
          <linearGradient id="piHeroBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B9EFF" />
            <stop offset="48%" stopColor="#0868E8" />
            <stop offset="100%" stopColor="#0B2E7A" />
          </linearGradient>
          <linearGradient id="piHeroNavy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1B2A63" />
            <stop offset="100%" stopColor="#0C1433" />
          </linearGradient>
          <linearGradient id="piHeroGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.97" />
            <stop offset="100%" stopColor="#EAF2FE" stopOpacity="0.86" />
          </linearGradient>
          <linearGradient id="piHeroRibbon" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0A3A9C" />
            <stop offset="48%" stopColor="#0868E8" />
            <stop offset="100%" stopColor="#56ACFF" />
          </linearGradient>
          <linearGradient id="piEdgeHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#3B9EFF" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="piPrismFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0868E8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#101A40" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Precision technical orbit geometry */}
        <circle
          cx="326"
          cy="250"
          r="204"
          fill="none"
          stroke="#DCE5F3"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <motion.circle
          cx="326"
          cy="250"
          r="152"
          fill="none"
          stroke="#0868E8"
          strokeOpacity="0.16"
          strokeWidth="1"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "326px 250px" }}
          strokeDasharray="60 28 16 28"
        />

        {/* Back depth slab — subtle translucent architectural plate */}
        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon
            points="178,116 472,72 520,256 226,300"
            fill="#F1F5FC"
            stroke="#DAE4F4"
            strokeWidth="1"
          />
        </motion.g>

        {/* Deep navy 3D isometric core block */}
        <motion.g
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Main front plane */}
          <rect
            x="176"
            y="108"
            width="292"
            height="208"
            rx="14"
            fill="url(#piHeroNavy)"
            transform="rotate(-6 322 212)"
          />
          {/* Top-left inner specular highlight */}
          <line
            x1="194"
            y1="116"
            x2="454"
            y2="90"
            stroke="url(#piEdgeHighlight)"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          {/* Minimal interface lines inside navy core */}
          <rect
            x="206"
            y="138"
            width="92"
            height="6"
            rx="3"
            fill="#FFFFFF"
            fillOpacity="0.22"
            transform="rotate(-6 322 212)"
          />
          <rect
            x="206"
            y="156"
            width="148"
            height="7"
            rx="3.5"
            fill="#2E8FFF"
            transform="rotate(-6 322 212)"
          />
          {/* Subtle matrix bars */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const heights = [38, 64, 50, 88, 72, 98];
            const h = heights[i];
            const fill =
              i === 5
                ? "#4DA6FF"
                : i === 3
                ? "#0868E8"
                : i % 2 === 0
                ? "rgba(255,255,255,0.14)"
                : "rgba(8,104,232,0.52)";
            return (
              <rect
                key={i}
                x={208 + i * 32}
                y={284 - h}
                width="20"
                height={h}
                rx="3"
                fill={fill}
                transform="rotate(-6 322 212)"
              />
            );
          })}
        </motion.g>

        {/* Sculpted sweeping electric-blue 3D ribbon */}
        <motion.path
          d="M72 346 C138 242, 232 194, 344 174 C446 156, 514 122, 566 64 L582 102 C522 168, 452 204, 348 224 C244 244, 162 292, 102 378 Z"
          fill="url(#piHeroRibbon)"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 3D Isometric Prism Cube (symbolizing engineering precision) */}
        <motion.g
          animate={{ y: [0, -11, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        >
          <polygon points="486,294 528,270 570,294 528,318" fill="#50A8FF" />
          <polygon points="486,294 528,318 528,366 486,342" fill="url(#piPrismFace)" />
          <polygon points="528,318 570,294 570,342 528,366" fill="#0868E8" />
          <polygon
            points="486,294 528,270 570,294 528,318"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </motion.g>

        {/* Foreground frosted glass product interface card */}
        <motion.g
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <rect
            x="236"
            y="220"
            width="264"
            height="174"
            rx="12"
            fill="url(#piHeroGlass)"
            stroke="#D6E0F0"
            strokeWidth="1.2"
          />
          <line x1="236" y1="254" x2="500" y2="254" stroke="#E4ECF7" strokeWidth="1" />
          <circle cx="258" cy="237" r="3.5" fill="#0868E8" />
          <circle cx="271" cy="237" r="3.5" fill="#CBD5E1" />
          <circle cx="284" cy="237" r="3.5" fill="#CBD5E1" />
          <rect x="404" y="229" width="76" height="16" rx="8" fill="#EAF2FE" />
          <rect x="418" y="235" width="48" height="4" rx="2" fill="#0868E8" />

          {/* Clean abstract typography & trend graph */}
          <rect x="258" y="272" width="96" height="11" rx="2.5" fill="#101A40" />
          <rect x="258" y="292" width="142" height="6" rx="2" fill="#94A3B8" fillOpacity="0.42" />
          <rect x="258" y="305" width="110" height="6" rx="2" fill="#94A3B8" fillOpacity="0.28" />

          <path
            d="M260,368 C295,358 318,340 348,346 C378,352 404,312 436,318 C456,322 468,304 478,296 L478,376 L260,376 Z"
            fill="url(#piHeroBlue)"
            fillOpacity="0.10"
          />
          <path
            d="M260,368 C295,358 318,340 348,346 C378,352 404,312 436,318 C456,322 468,304 478,296"
            fill="none"
            stroke="#0868E8"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="478" cy="296" r="5" fill="#0868E8" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="348" cy="346" r="3.5" fill="#101A40" stroke="#FFFFFF" strokeWidth="1.5" />
        </motion.g>

        {/* Left floating architectural brand module */}
        <motion.g
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 7.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
        >
          <rect
            x="78"
            y="258"
            width="138"
            height="104"
            rx="12"
            fill="#FFFFFF"
            stroke="#DCE5F3"
            strokeWidth="1.2"
          />
          <rect x="98" y="278" width="38" height="38" rx="8" fill="url(#piHeroBlue)" />
          <path d="M110 303 L117 290 L124 303 Z" fill="#FFFFFF" fillOpacity="0.94" />
          <rect x="148" y="285" width="48" height="8" rx="2" fill="#101A40" />
          <rect x="148" y="300" width="34" height="5" rx="2" fill="#94A3B8" fillOpacity="0.52" />
          <rect x="98" y="334" width="98" height="5" rx="2.5" fill="#E9EFF8" />
          <rect x="98" y="334" width="70" height="5" rx="2.5" fill="#0868E8" />
        </motion.g>

        {/* Minimal geometric floating accents */}
        <motion.circle
          cx="154"
          cy="158"
          r="6"
          fill="#0868E8"
          animate={{ opacity: [0.45, 1, 0.45], scale: [0.95, 1.15, 0.95] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="526" cy="196" r="4.5" fill="#101A40" fillOpacity="0.24" />
        <circle cx="428" cy="422" r="4" fill="#0868E8" fillOpacity="0.45" />
        <path
          d="M500 72 L514 72 M507 65 L507 79"
          stroke="#0868E8"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
        <path
          d="M112 396 L124 396 M118 390 L118 402"
          stroke="#101A40"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.22"
        />
      </motion.svg>
    </div>
  );
}
