"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AboutExtendedSections } from "./AboutExtendedSections";
import { EASE_PREMIUM } from "./MotionProvider";

interface Founder {
  id: string;
  name: string;
  degree: string;
  focus: string;
  description: string;
  skills: string[];
  photo: string;
  alt: string;
  objectPosition: string;
}

const FOUNDERS: Founder[] = [
  {
    id: "darsh-patel",
    name: "Darsh Patel",
    degree: "B.E. Information Technology",
    focus: "Frontend Development, SEO & Deployment",
    description:
      "Builds responsive, modern interfaces, improves search visibility and manages reliable website launches.",
    skills: ["Frontend", "SEO", "Deployment"],
    photo: "/images/team/darsh-patel-studio.jpg",
    alt: "Portrait of Darsh Patel at Praman Infotech",
    objectPosition: "object-[50%_20%]",
  },
  {
    id: "divya-patel",
    name: "Divya Patel",
    degree: "B.E. Information Technology",
    focus: "Software Testing, Quality Assurance & Digital Marketing",
    description:
      "Focuses on product quality, testing across devices and helping businesses strengthen their digital presence.",
    skills: ["Testing", "QA", "Marketing"],
    photo: "/images/team/divya-patel.jpg",
    alt: "Portrait of Divya Patel at Praman Infotech",
    objectPosition: "object-[50%_20%]",
  },
  {
    id: "om-patel",
    name: "Om Patel",
    degree: "B.E. Information Technology",
    focus: "Backend Development, Database Management & API Integration",
    description:
      "Develops reliable backend systems, manages structured databases and integrates APIs for scalable applications.",
    skills: ["Backend", "Databases", "APIs"],
    photo: "/images/team/om-patel.jpg",
    alt: "Portrait of Om Patel at Praman Infotech",
    objectPosition: "object-[50%_18%]",
  },
];

// Deterministic floating blue particles (no Math.random() hydration mismatch)
const PARTICLES = [
  { left: "8%", top: "18%", size: 4, duration: 9, delay: 0 },
  { left: "16%", top: "72%", size: 3, duration: 11, delay: 1.2 },
  { left: "24%", top: "36%", size: 5, duration: 10, delay: 0.5 },
  { left: "38%", top: "82%", size: 3, duration: 12, delay: 2.0 },
  { left: "52%", top: "14%", size: 4, duration: 9.5, delay: 0.8 },
  { left: "66%", top: "64%", size: 5, duration: 13, delay: 1.5 },
  { left: "78%", top: "24%", size: 3, duration: 10.5, delay: 0.3 },
  { left: "86%", top: "76%", size: 4, duration: 11.5, delay: 1.8 },
  { left: "92%", top: "40%", size: 3, duration: 9, delay: 0.9 },
];

function StaggeredWords({
  text,
  highlightFrom = -1,
  className = "",
}: {
  text: string;
  highlightFrom?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <span
      className={`inline-flex flex-wrap justify-center gap-x-[0.26em] gap-y-1 ${className}`}
    >
      {words.map((word, idx) => {
        const isHighlighted = highlightFrom >= 0 && idx >= highlightFrom;
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden pb-1"
          >
            <motion.span
              initial={prefersReduced ? false : { y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.72,
                delay: 0.08 + idx * 0.07,
                ease: EASE_PREMIUM,
              }}
              className={`inline-block ${
                isHighlighted
                  ? "bg-gradient-to-r from-[#5EA8FF] via-[#2E8FFF] to-[#7CC0FF] bg-clip-text text-transparent"
                  : ""
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

function FounderCard({
  founder,
  index,
}: {
  founder: Founder;
  index: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.6,
        delay: index * 0.09,
        ease: EASE_PREMIUM,
      }}
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F2] bg-white shadow-[0_8px_28px_rgba(16,26,64,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0868E8]/55 hover:shadow-[0_18px_44px_rgba(8,104,232,0.12)] ${
        index === 2
          ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.875rem)] lg:col-span-1 lg:mx-0 lg:w-auto"
          : ""
      }`}
    >
      {/* Thin blue accent line along top */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#101A40] via-[#0868E8] to-[#2E8FFF]"
      />

      {/* Prominent untouched portrait photograph */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EEF2F7]">
        <Image
          src={founder.photo}
          alt={founder.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover ${founder.objectPosition} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]`}
        />
      </div>

      {/* Founder expertise & details (aligned bottom tags across all 3 cards) */}
      <div className="flex flex-1 flex-col p-6 text-left sm:p-7">
        <div>
          <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[#101A40] transition-colors duration-250 group-hover:text-[#0868E8]">
            {founder.name}
          </h3>
          <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0868E8]">
            {founder.degree}
          </p>
        </div>

        <p className="mt-3.5 text-[14px] font-semibold leading-[1.45] text-[#101A40]">
          {founder.focus}
        </p>

        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#6B7280]">
          {founder.description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-2 border-t border-[#EEF2F7] pt-4">
            {founder.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-sm border border-[#E2EAF7] bg-[#F5F8FE] px-2.5 py-1 text-[11.5px] font-semibold text-[#0868E8]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function MagneticButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.2);
    y.set(dy * 0.28);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-sm bg-[#0868E8] px-8 py-4 text-[15.5px] font-semibold text-white shadow-[0_14px_34px_rgba(8,104,232,0.42)] transition-colors duration-300 hover:bg-[#1978F5]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <span className="relative z-10">{children}</span>
      </Link>
    </motion.div>
  );
}

export function AboutExperience() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroParallaxY = useTransform(heroScroll, [0, 1], [0, 64]);
  const orbParallaxY = useTransform(heroScroll, [0, 1], [0, -52]);

  return (
    <div className="overflow-x-clip">
      {/* ================================================================
          SECTION 1: ABOUT US — Deep navy canvas with floating particles,
          blue light trails, parallax, and staggered word reveal
      ================================================================= */}
      <section
        ref={heroRef}
        aria-labelledby="about-hero-heading"
        className="relative flex min-h-[70vh] items-center overflow-hidden bg-[#101A40] text-white sm:min-h-[74vh]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_25%,transparent_80%)]"
        />

        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { y: orbParallaxY }}
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.48, 0.7, 0.48] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.42)_0%,rgba(46,143,255,0.12)_42%,transparent_72%)] blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { x: [-18, 18, -18], opacity: [0.22, 0.38, 0.22] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(46,143,255,0.34)_0%,transparent_70%)] blur-3xl"
        />

        {!prefersReduced && (
          <>
            <motion.div
              aria-hidden="true"
              animate={{ x: ["-40%", "140%"] }}
              transition={{
                duration: 11,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 2,
              }}
              className="pointer-events-none absolute left-0 top-[28%] h-px w-[340px] bg-gradient-to-r from-transparent via-[#4DA6FF]/70 to-transparent"
            />
            <motion.div
              aria-hidden="true"
              animate={{ x: ["140%", "-40%"] }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
                delay: 3,
              }}
              className="pointer-events-none absolute left-0 bottom-[22%] h-px w-[280px] bg-gradient-to-r from-transparent via-[#0868E8]/80 to-transparent"
            />
          </>
        )}

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {PARTICLES.map((p, idx) => (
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
                  : {
                      y: [0, -18, 0],
                      opacity: [0.22, 0.72, 0.22],
                    }
              }
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute rounded-full bg-[#5EA8FF] shadow-[0_0_12px_rgba(94,168,255,0.85)] ${
                idx > 4 ? "hidden sm:block" : "block"
              }`}
            />
          ))}
        </div>

        <motion.div
          style={prefersReduced ? undefined : { y: heroParallaxY }}
          className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-10"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-[#5EA8FF]/30 bg-[#0868E8]/15 px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#7CC0FF] backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#5EA8FF]" />
            About Us
          </motion.div>

          <h1
            id="about-hero-heading"
            className="mt-7 text-[36px] font-extrabold leading-[1.08] tracking-[-0.036em] text-white sm:text-[54px] lg:text-[64px]"
          >
            <StaggeredWords
              text="We Turn Ideas Into Digital Reality."
              highlightFrom={3}
            />
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: EASE_PREMIUM }}
            className="mx-auto mt-7 max-w-2xl text-[16.5px] leading-[1.7] text-[#C4D1E8] sm:text-[19px]"
          >
            Praman Infotech is a creative technology studio helping businesses
            stand out with fast websites, thoughtful interfaces, and dependable
            digital products built for real growth.
          </motion.p>
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#0868E8] to-transparent"
        />
      </section>

      {/* ================================================================
          SECTION 2: THREE BROTHERS. ONE VISION. — Integrated founder cards
      ================================================================= */}
      <section
        aria-labelledby="founders-heading"
        className="relative bg-gradient-to-b from-white via-[#F6F8FC] to-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_PREMIUM }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0868E8]">
              Meet The Founders
            </p>
            <h2
              id="founders-heading"
              className="mt-3 text-3xl font-extrabold tracking-[-0.034em] text-[#101A40] sm:text-4xl lg:text-[46px]"
            >
              Three Brothers. One Vision.
            </h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
            {FOUNDERS.map((founder, index) => (
              <FounderCard key={founder.id} founder={founder} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          EXTENDED COMPANY SECTIONS: Our Expertise,
          Why Choose Praman Infotech, Our Work Process
      ================================================================= */}
      <AboutExtendedSections />

      {/* ================================================================
          FINAL CTA — Navy band with animated trails & magnetic button
      ================================================================= */}
      <section
        aria-labelledby="build-together-heading"
        className="relative overflow-hidden bg-[#101A40] py-20 text-white sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#0868E8] to-transparent opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-40"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.1, 1], opacity: [0.32, 0.52, 0.32] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.45)_0%,transparent_70%)] blur-3xl"
        />
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-35%", "135%"] }}
            transition={{
              duration: 9.5,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 1.5,
            }}
            className="pointer-events-none absolute left-0 top-[50%] h-px w-[320px] bg-gradient-to-r from-transparent via-[#5EA8FF]/55 to-transparent"
          />
        )}

        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#69B0FF]"
          >
            Let&apos;s Build Together
          </motion.p>

          <motion.h2
            id="build-together-heading"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_PREMIUM }}
            className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] text-white sm:text-5xl"
          >
            Your Next Big Idea Starts Here.
          </motion.h2>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.52, delay: 0.14, ease: EASE_PREMIUM }}
            className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[#C4D1E8] sm:text-[18px]"
          >
            Let&apos;s turn your vision into a digital solution.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_PREMIUM }}
            className="mt-9"
          >
            <MagneticButton href="/contact">
              <span className="inline-flex items-center gap-2">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
