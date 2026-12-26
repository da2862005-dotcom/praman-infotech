"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Database,
  Layers,
  LayoutTemplate,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { EASE_PREMIUM } from "./MotionProvider";

const EXPERTISE_CARDS = [
  {
    number: "01",
    title: "Frontend Development & UI/UX",
    description:
      "Fast, responsive interfaces designed for clarity, smooth navigation, and effortless usability across every screen.",
    icon: LayoutTemplate,
  },
  {
    number: "02",
    title: "Backend Development & Databases",
    description:
      "Structured server architecture, reliable APIs, and clean data modeling engineered for long-term stability.",
    icon: Database,
  },
  {
    number: "03",
    title: "SEO & Digital Marketing",
    description:
      "Search-friendly structure, performance optimization, and focused digital reach that connects businesses with customers.",
    icon: TrendingUp,
  },
  {
    number: "04",
    title: "Testing & Deployment",
    description:
      "Thorough cross-device quality assurance, smooth cloud launches, and dependable ongoing care after release.",
    icon: ShieldCheck,
  },
];

const WHY_CHOOSE_CARDS = [
  {
    title: "One Team, Multiple Skills",
    description:
      "Design, frontend, backend, testing, SEO, and deployment handled together by one coordinated team.",
    icon: Users,
  },
  {
    title: "Modern Technology",
    description:
      "Clean, up-to-date web technologies selected for speed, security, and easy future updates.",
    icon: Cpu,
  },
  {
    title: "Quality-Focused Development",
    description:
      "Careful attention to responsiveness, clarity, performance, and cross-device testing before every launch.",
    icon: Layers,
  },
  {
    title: "Solutions Built Around Your Business",
    description:
      "Practical digital products tailored to your goals—without unnecessary complexity or bloated templates.",
    icon: Rocket,
  },
];

const TIMELINE_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your business goals, users, and project scope.",
  },
  {
    number: "02",
    title: "Design",
    description: "Shape clear layouts and interfaces built around usability.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build fast, reliable frontend, backend, and integrations.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Test thoroughly, deploy smoothly, and support after launch.",
  },
];

export function AboutExtendedSections() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* ================================================================
          OUR EXPERTISE — 4 animated gradient-accented cards
      ================================================================= */}
      <section
        aria-labelledby="our-expertise-heading"
        className="border-t border-[#E6EAF2] bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0868E8]">
              Our Expertise
            </p>
            <h2
              id="our-expertise-heading"
              className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.034em] text-[#101A40] sm:text-4xl lg:text-[42px]"
            >
              Everything Your Business Needs to Grow.
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:gap-6">
            {EXPERTISE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.number}
                  initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: EASE_PREMIUM,
                  }}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { y: -4, transition: { duration: 0.25 } }
                  }
                  className="group relative overflow-hidden rounded-xl border border-[#E2E8F2] bg-gradient-to-br from-white via-white to-[#F4F8FF] p-6 shadow-[0_6px_24px_rgba(16,26,64,0.03)] transition-all duration-300 hover:border-[#0868E8]/40 hover:shadow-[0_18px_42px_rgba(8,104,232,0.12)] sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.18)_0%,transparent_70%)] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#0868E8] to-[#2E8FFF] text-white shadow-[0_8px_20px_rgba(8,104,232,0.28)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <span className="font-mono text-[12.5px] font-semibold text-[#94A3B8] transition-colors group-hover:text-[#0868E8]">
                      {card.number}
                    </span>
                  </div>

                  <h3 className="relative mt-6 text-[20px] font-bold tracking-[-0.02em] text-[#101A40] transition-colors group-hover:text-[#0868E8] sm:text-[21px]">
                    {card.title}
                  </h3>
                  <p className="relative mt-2.5 text-[14.5px] leading-[1.65] text-[#6B7280]">
                    {card.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          WHY CHOOSE PRAMAN INFOTECH — Deep navy accent band with 4 cards
      ================================================================= */}
      <section
        aria-labelledby="why-choose-heading"
        className="relative overflow-hidden bg-[#101A40] py-16 text-white sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.3)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#69B0FF]">
              Why Choose Praman Infotech
            </p>
            <h2
              id="why-choose-heading"
              className="mt-3 text-3xl font-extrabold tracking-[-0.034em] text-white sm:text-4xl"
            >
              Built With Precision &amp; Purpose.
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {WHY_CHOOSE_CARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.07,
                    ease: EASE_PREMIUM,
                  }}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { y: -3, transition: { duration: 0.22 } }
                  }
                  className="group rounded-xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#3B9EFF]/55 hover:bg-white/[0.07] sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0868E8]/25 text-[#69B0FF] transition-colors group-hover:bg-[#0868E8] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <h3 className="text-[19px] font-bold tracking-[-0.018em] text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.62] text-[#C2CEE4]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          OUR WORK PROCESS — Animated horizontal scroll timeline
      ================================================================= */}
      <section
        aria-labelledby="about-process-heading"
        className="border-t border-[#E6EAF2] bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#0868E8]">
              Our Work Process
            </p>
            <h2
              id="about-process-heading"
              className="mt-3 text-3xl font-extrabold tracking-[-0.034em] text-[#101A40] sm:text-4xl"
            >
              From Idea to Launch.
            </h2>
          </motion.div>

          <div className="relative mt-14 sm:mt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[34px] z-0 hidden h-[2px] overflow-hidden rounded-full bg-[#E6EAF2] lg:block"
            >
              <motion.div
                initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.05, ease: EASE_PREMIUM }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full bg-gradient-to-r from-[#0868E8] via-[#2E8FFF] to-[#101A40]"
              />
            </div>

            <ol className="relative z-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
              {TIMELINE_STEPS.map((step, idx) => (
                <motion.li
                  key={step.number}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.52,
                    delay: idx * 0.14,
                    ease: EASE_PREMIUM,
                  }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.div
                    initial={prefersReduced ? false : { scale: 0.8 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.14,
                      ease: EASE_PREMIUM,
                    }}
                    className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-2 border-[#0868E8]/25 bg-white font-mono text-[18px] font-bold text-[#0868E8] shadow-[0_8px_24px_rgba(8,104,232,0.12)]"
                  >
                    {step.number}
                  </motion.div>

                  <h3 className="mt-5 text-[21px] font-bold tracking-[-0.02em] text-[#101A40]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[240px] text-[14.5px] leading-[1.6] text-[#6B7280]">
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
