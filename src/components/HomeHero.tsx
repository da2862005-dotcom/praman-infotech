"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { StudioOrbitalObject } from "./StudioOrbitalObject";
import { EASE_PREMIUM } from "./MotionProvider";

const TICKER_ITEMS = [
  "WEB DEVELOPMENT",
  "WEB APPLICATIONS",
  "UI/UX DESIGN",
  "SEO",
  "DIGITAL SOLUTIONS",
];

const HERO_LINES: Array<Array<{ text: string; blue?: boolean }>> = [
  [{ text: "We" }, { text: "Build" }],
  [{ text: "What" }, { text: "Moves" }],
  [
    { text: "Business", blue: true },
    { text: "Forward.", blue: true },
  ],
];

const AMBIENT_PARTICLES = [
  { left: "6%", top: "20%", size: 3.5, duration: 9, delay: 0 },
  { left: "44%", top: "14%", size: 3, duration: 11, delay: 0.9 },
  { left: "89%", top: "16%", size: 4, duration: 10, delay: 0.4 },
  { left: "94%", top: "68%", size: 3, duration: 12, delay: 1.4 },
  { left: "12%", top: "78%", size: 3, duration: 9.5, delay: 0.7 },
];

/** Magnetic spring button wrapper (tactile tap on touch, gentle pull on desktop) */
function MagneticCTA({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18 });
  const sy = useSpring(y, { stiffness: 240, damping: 18 });

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.2);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.26);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={prefersReduced ? undefined : { x: sx, y: sy }}
      className="flex-1 sm:flex-none"
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={
          variant === "primary"
            ? "group relative inline-flex h-[48px] w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-sm bg-[#0875EE] px-4 text-[13.5px] font-semibold text-white shadow-[0_14px_34px_rgba(8,117,238,0.44)] transition-all duration-300 hover:bg-[#1E88FF] active:scale-[0.98] sm:h-[54px] sm:w-auto sm:px-7 sm:text-[15px]"
            : "group inline-flex h-[48px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border border-white/22 bg-white/[0.05] px-4 text-[13.5px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#6BB4FF]/60 hover:bg-white/[0.1] active:scale-[0.98] sm:h-[54px] sm:w-auto sm:px-7 sm:text-[15px]"
        }
      >
        {variant === "primary" && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />
        )}
        <span className="relative z-10 inline-flex items-center gap-1.5">
          {children}
        </span>
      </Link>
    </motion.div>
  );
}

export function HomeHero() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const textParallax = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const objectParallax = useTransform(scrollYProgress, [0, 1], [0, -32]);

  function scrollToIntro() {
    document
      .getElementById("company-intro")
      ?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  }

  return (
    <section
      ref={heroRef}
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-[#070D21] text-white"
    >
      {/* Subtle architectural technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_90%_82%_at_62%_42%,#000_20%,transparent_84%)]"
      />

      {/* Ambient animated midnight / electric blue lighting */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.09, 1], opacity: [0.45, 0.7, 0.45] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 right-[6%] h-[420px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.34)_0%,rgba(46,143,255,0.10)_45%,transparent_72%)] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReduced
            ? undefined
            : { x: [-16, 16, -16], opacity: [0.24, 0.42, 0.24] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.26)_0%,transparent_70%)] blur-3xl"
      />

      {/* Top electric-blue hairline light beam */}
      <div
        aria-hidden="true"
        className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#0875EE]/85 to-transparent"
      />

      {/* Subtle ambient drifting particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {AMBIENT_PARTICLES.map((p, idx) => (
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
                : { y: [0, -12, 0], opacity: [0.22, 0.72, 0.22] }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-[#6BB4FF] shadow-[0_0_10px_rgba(107,180,255,0.85)]"
          />
        ))}
      </div>

      {/* Asymmetric Editorial Stage */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-9 min-[420px]:px-6 sm:gap-10 sm:px-8 sm:pb-14 sm:pt-14 lg:min-h-[calc(100vh-118px)] lg:grid-cols-12 lg:gap-6 lg:px-10 lg:pb-16 lg:pt-14">
        {/* LEFT: Oversized Expressive Typography & Magnetic CTAs */}
        <motion.div
          style={prefersReduced ? undefined : { y: textParallax }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-[#5EA8FF]/30 bg-[#0875EE]/16 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#8AC4FF] backdrop-blur-sm sm:text-[11px]"
          >
            <span className="relative flex h-2 w-2">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5EA8FF] opacity-70" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5EA8FF]" />
            </span>
            Praman Infotech · Digital Studio
          </motion.div>

          <h1
            id="home-hero-heading"
            className="mt-5 text-[38px] font-extrabold leading-[1.01] tracking-[-0.044em] text-white min-[390px]:text-[40px] min-[430px]:text-[44px] sm:mt-6 sm:text-[62px] lg:text-[74px] xl:text-[82px]"
          >
            {HERO_LINES.map((line, lineIdx) => (
              <span
                key={lineIdx}
                className="flex flex-wrap overflow-hidden pb-[0.06em]"
              >
                {line.map((word, wordIdx) => (
                  <span key={word.text} className="inline-flex">
                    <motion.span
                      initial={
                        prefersReduced ? false : { y: "110%", opacity: 0 }
                      }
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.68,
                        delay: 0.06 + lineIdx * 0.1 + wordIdx * 0.06,
                        ease: EASE_PREMIUM,
                      }}
                      className={
                        word.blue
                          ? "bg-gradient-to-r from-[#5BA8FF] via-[#0875EE] to-[#98CEFF] bg-clip-text text-transparent"
                          : "text-white"
                      }
                    >
                      {word.text}
                    </motion.span>
                    {(wordIdx < line.length - 1 ||
                      lineIdx < HERO_LINES.length - 1) && (
                      <span className="inline-block w-[0.2em]">{" "}</span>
                    )}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.36, ease: EASE_PREMIUM }}
            className="mt-4 max-w-lg text-[15px] leading-[1.64] text-[#B9C8E4] sm:mt-6 sm:text-[18px] sm:leading-[1.68]"
          >
            Modern websites, custom web applications, and thoughtful digital
            experiences engineered for real business growth.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.46, ease: EASE_PREMIUM }}
            className="mt-6 flex flex-row items-center gap-2.5 sm:mt-8 sm:gap-4"
          >
            <MagneticCTA href="/portfolio" variant="primary">
              <span>Explore Our Work</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </MagneticCTA>
            <MagneticCTA href="/contact" variant="secondary">
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8AC4FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticCTA>
          </motion.div>

          {/* Desktop subtle scroll cue */}
          <motion.button
            type="button"
            onClick={scrollToIntro}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.68 }}
            className="group mt-10 hidden items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#8CA4CE] transition-colors hover:text-white lg:inline-flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] transition-colors group-hover:border-[#0875EE] group-hover:bg-[#0875EE]">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
            <span>Discover Praman Infotech</span>
          </motion.button>
        </motion.div>

        {/* RIGHT: Interactive 3D-Inspired Connected Systems Object */}
        <motion.div
          style={prefersReduced ? undefined : { y: objectParallax }}
          className="lg:col-span-5"
        >
          <StudioOrbitalObject />
        </motion.div>
      </div>

      {/* Capabilities Ticker anchored across bottom of hero */}
      <div
        aria-label="Core capabilities"
        className="relative overflow-hidden border-t border-white/10 bg-[#050A1B]/80 py-3.5 backdrop-blur-sm sm:py-4"
      >
        <div className="hero-ticker-track">
          <div className="flex shrink-0 items-center">
            {TICKER_ITEMS.map((item) => (
              <span
                key={`a-${item}`}
                className="inline-flex shrink-0 items-center gap-5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8D7F2] sm:gap-7 sm:px-3.5 sm:text-[11.5px]"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#0875EE] shadow-[0_0_8px_rgba(8,117,238,0.85)]"
                />
              </span>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="marquee-clone flex shrink-0 items-center"
          >
            {TICKER_ITEMS.map((item) => (
              <span
                key={`b-${item}`}
                className="inline-flex shrink-0 items-center gap-5 px-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C8D7F2] sm:gap-7 sm:px-3.5 sm:text-[11.5px]"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#0875EE] shadow-[0_0_8px_rgba(8,117,238,0.85)]" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Clean straight full-width horizontal divider ending the dark hero */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#0875EE]/35 via-[#0875EE] to-[#0875EE]/35"
      />
    </section>
  );
}
