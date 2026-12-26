"use client";

import { motion } from "framer-motion";
import { EASE_PREMIUM, Reveal } from "./MotionProvider";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your goals, audience and requirements before starting.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We create clean designs and layouts that are reviewed before development.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We build your solution using modern, reliable technologies.",
  },
  {
    number: "04",
    title: "Deploy",
    description: "We launch, test and support your project after delivery.",
  },
];

export function ProcessSection() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="border-t border-[#E6EAF2] bg-[#F5F6FA]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        {/* Centered section header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
              Our Process
            </p>
            <h2
              id="how-we-work-heading"
              className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] text-[#101A40] sm:text-4xl lg:text-[44px]"
            >
              How We Work
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-[1.68] text-[#777777] sm:text-[16.5px]">
              A transparent, simple process that keeps you involved from the
              first idea to the final launch.
            </p>
          </div>
        </Reveal>

        {/* Desktop: 4 connected horizontal steps | Mobile: vertical centered steps */}
        <div className="relative mt-16 sm:mt-20">
          {/* Thin horizontal connecting line behind the 4 desktop circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[35px] z-0 hidden h-px bg-[#D9DFE9] lg:block"
          />

          <ol className="relative z-10 grid grid-cols-1 gap-12 sm:gap-14 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <li
                key={step.number}
                className="flex flex-col items-center text-center"
              >
                {/* 70x70 circular number indicator */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: EASE_PREMIUM,
                  }}
                  aria-hidden="true"
                  className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full border border-[#DDE2EC] bg-white font-mono text-[19px] font-bold tracking-[-0.02em] text-[#0868E8]"
                >
                  {step.number}
                </motion.div>

                {/* Step title */}
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08 + 0.08,
                    ease: EASE_PREMIUM,
                  }}
                  className="mt-6 text-[21px] font-bold tracking-[-0.02em] text-[#101A40]"
                >
                  {step.title}
                </motion.h3>

                {/* Short centered description */}
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08 + 0.14,
                    ease: EASE_PREMIUM,
                  }}
                  className="mt-2.5 max-w-[260px] text-[15px] leading-[1.62] text-[#777777]"
                >
                  {step.description}
                </motion.p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
