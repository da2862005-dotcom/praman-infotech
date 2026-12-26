"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { CLIENT_LOGOS, type ClientLogoItem } from "@/data/clients";
import { EASE_PREMIUM } from "./MotionProvider";

function LogoCard({
  client,
  isClone = false,
  index = 0,
}: {
  client: ClientLogoItem;
  isClone?: boolean;
  index?: number;
}) {
  const prefersReduced = useReducedMotion();

  const cardInner = (
    <motion.div
      initial={
        isClone || prefersReduced ? false : { opacity: 0, y: 14, scale: 0.96 }
      }
      whileInView={isClone ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: isClone ? 0 : index * 0.07,
        ease: EASE_PREMIUM,
      }}
      className="group relative flex h-[96px] w-[206px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#DCE5F4]/90 bg-white px-6 shadow-[0_8px_28px_rgba(16,27,66,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0875EE]/50 hover:shadow-[0_16px_40px_rgba(8,117,238,0.16)] sm:h-[112px] sm:w-[248px] sm:px-7"
    >
      {/* Subtle blue accent lighting sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0875EE] via-[#5EA8FF] to-[#0875EE] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
      <Image
        src={client.logo}
        alt={isClone ? "" : client.alt}
        width={client.width}
        height={client.height}
        loading="eager"
        decoding="async"
        className={`relative z-10 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] ${
          client.visualClass || "h-9 sm:h-10"
        }`}
        draggable={false}
      />
    </motion.div>
  );

  if (client.websiteUrl) {
    return (
      <a
        href={client.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isClone ? undefined : `Visit ${client.name}`}
        tabIndex={isClone ? -1 : undefined}
        className="shrink-0 rounded-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0875EE] focus-visible:ring-offset-2"
      >
        {cardInner}
      </a>
    );
  }

  return cardInner;
}

export function ClientLogoMarquee() {
  const prefersReduced = useReducedMotion();
  // Base sequence repeated twice per half-track only for seamless infinite looping on ultrawide screens
  const trackHalf = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      aria-labelledby="clients-heading"
      className="relative overflow-hidden border-b border-[#E2E8F4] bg-gradient-to-b from-[#EEF4FF] via-[#F4F6FD] to-white py-16 sm:py-22 lg:py-24"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-dots opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_18%,transparent_82%)]"
      />

      {/* Soft blue ambient glow behind the logo showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[62%] h-56 w-[760px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.16)_0%,rgba(94,168,255,0.06)_48%,transparent_75%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          {/* Small animated pill label */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-[#CFE0FA] bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0875EE] shadow-[0_4px_14px_rgba(8,117,238,0.08)] backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0875EE] opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0875EE]" />
            </span>
            <span>Our Clients &amp; Partners</span>
          </motion.div>

          {/* Main heading */}
          <motion.h2
            id="clients-heading"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.56, delay: 0.06, ease: EASE_PREMIUM }}
            className="mt-5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.036em] text-[#101B42] sm:text-4xl lg:text-[46px]"
          >
            Trusted by Businesses.{" "}
            <span className="text-[#0875EE]">Built for Growth.</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.52, delay: 0.14, ease: EASE_PREMIUM }}
            className="mx-auto mt-3.5 max-w-xl text-[15px] leading-[1.65] text-[#5B667D] sm:text-[17px]"
          >
            Proud to collaborate with ambitious businesses and innovative
            brands.
          </motion.p>
        </div>
      </div>

      {/* Full-width seamless infinite marquee (pauses on hover via CSS) */}
      <div className="marquee-viewport relative mt-11 py-3 sm:mt-13">
        <div className="marquee-track">
          {/* Primary loop half */}
          <div className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
            {trackHalf.map((client, idx) => (
              <div
                key={`primary-${client.id}-${idx}`}
                className={idx >= CLIENT_LOGOS.length ? "marquee-clone shrink-0" : "shrink-0"}
              >
                <LogoCard
                  client={client}
                  isClone={idx >= CLIENT_LOGOS.length}
                  index={idx}
                />
              </div>
            ))}
          </div>

          {/* Seamless duplicate half */}
          <div
            aria-hidden="true"
            className="marquee-clone flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
          >
            {trackHalf.map((client, idx) => (
              <LogoCard
                key={`clone-${client.id}-${idx}`}
                client={client}
                isClone
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
