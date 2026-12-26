"use client";

import { Suspense, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Layers,
  Mail,
  MessageSquare,
  Target,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { EASE_PREMIUM } from "./MotionProvider";

const HERO_PARTICLES = [
  { left: "8%", top: "24%", size: 4, duration: 8.5, delay: 0 },
  { left: "24%", top: "76%", size: 3, duration: 10.5, delay: 0.9 },
  { left: "62%", top: "18%", size: 3.5, duration: 9.5, delay: 0.4 },
  { left: "82%", top: "68%", size: 4, duration: 11, delay: 1.2 },
  { left: "92%", top: "28%", size: 3, duration: 8, delay: 0.6 },
];

const TRUST_HIGHLIGHTS = [
  {
    icon: MessageSquare,
    title: "Direct Communication",
    description: "Speak directly with the team building your project.",
  },
  {
    icon: Layers,
    title: "Tailored Digital Solutions",
    description: "Custom-built around your goals, never generic templates.",
  },
  {
    icon: Target,
    title: "Project-Focused Approach",
    description: "Clear scope, clean execution, and attention to every detail.",
  },
];

function ContactCardWrapper({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease: EASE_PREMIUM }}
    >
      {children}
    </motion.div>
  );
}

export function ContactExperience() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="overflow-x-clip">
      {/* ================================================================
          1. HERO — Midnight navy & animated electric-blue studio header
      ================================================================= */}
      <section
        aria-labelledby="contact-hero-heading"
        className="relative overflow-hidden bg-[#0B1434] text-white"
      >
        {/* Subtle technical grid pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_40%,#000_22%,transparent_84%)]"
        />

        {/* Animated subtle electric-blue gradient glows */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.12, 1],
                  x: [0, 18, 0],
                  opacity: [0.42, 0.68, 0.42],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-28 h-[340px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.42)_0%,rgba(94,168,255,0.12)_45%,transparent_72%)] blur-3xl lg:h-[420px] lg:w-[640px]"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : {
                  scale: [1, 1.08, 1],
                  x: [0, -14, 0],
                  opacity: [0.22, 0.4, 0.22],
                }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.42)_0%,transparent_70%)] blur-3xl lg:h-80 lg:w-80"
        />

        {/* Subtle top hairline seam */}
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#0875EE]/80 to-transparent"
        />

        {/* Lightweight floating decorative particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {HERO_PARTICLES.map((p, idx) => (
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
              className="absolute rounded-full bg-[#7CC0FF] shadow-[0_0_10px_rgba(124,192,255,0.85)]"
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-10 min-[420px]:px-6 sm:px-8 sm:pb-16 sm:pt-14 lg:px-10 lg:pb-18 lg:pt-20">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-[#5EA8FF]/30 bg-[#0875EE]/18 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#8AC4FF] backdrop-blur-sm sm:text-[11px]"
          >
            <span className="relative flex h-2 w-2">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5EA8FF] opacity-70" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5EA8FF]" />
            </span>
            <span>Contact</span>
          </motion.div>

          <h1
            id="contact-hero-heading"
            className="mt-4 max-w-3xl text-[32px] font-extrabold leading-[1.08] tracking-[-0.036em] text-white min-[390px]:text-[35px] sm:mt-5 sm:text-[46px] lg:text-[58px] lg:leading-[1.06]"
          >
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.06, ease: EASE_PREMIUM }}
              className="block"
            >
              Let&apos;s Build Something{" "}
              <span className="bg-gradient-to-r from-[#6BB4FF] via-[#2E8FFF] to-[#9ED2FF] bg-clip-text text-transparent">
                Together.
              </span>
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.16, ease: EASE_PREMIUM }}
            className="mt-3.5 max-w-xl text-[15px] leading-[1.62] text-[#C4D3EC] sm:mt-4 sm:text-[17.5px] sm:leading-[1.65]"
          >
            Have a project in mind? Tell us what you need. We&apos;d love to
            hear from you.
          </motion.p>
        </div>

        {/* Crisp straight horizontal divider */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-[#0875EE]/30 via-[#0875EE] to-[#0875EE]/30"
        />
      </section>

      {/* ================================================================
          2. MAIN TWO-COLUMN STUDIO LAYOUT (stacked cleanly on mobile)
      ================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FF] via-[#F9FBFF] to-white">
        {/* Soft ambient lighting behind glass form card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(8,117,238,0.10)_0%,transparent_70%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-12 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(22,163,74,0.07)_0%,transparent_70%)] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-dots opacity-30 [mask-image:linear-gradient(to_bottom,#000_0%,transparent_55%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 min-[420px]:px-5 sm:px-8 sm:pb-20 sm:pt-12 lg:px-10 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* LEFT COLUMN — Interactive Contact Cards & Trust Highlights */}
            <aside className="space-y-6 lg:col-span-5 lg:space-y-7">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: EASE_PREMIUM }}
                className="hidden lg:block"
              >
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#0875EE]">
                  Get In Touch
                </p>
                <h2 className="mt-2.5 text-[28px] font-extrabold leading-[1.2] tracking-[-0.028em] text-[#101A40]">
                  Start a conversation about your next project.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#5B667D]">
                  Whether you need a business website, a custom web application,
                  UI/UX design, or digital growth support, fill out the form to
                  open your pre-filled enquiry directly on WhatsApp.
                </p>
              </motion.div>

              {/* Contact Cards (2-col compact on mobile, stacked premium on desktop) */}
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
                {/* WHATSAPP PREMIUM INTERACTIVE CARD (phone number kept strictly hidden) */}
                <ContactCardWrapper delay={0.05}>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex h-full items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#BBF7D0]/85 bg-gradient-to-br from-white via-[#F6FEF9] to-[#ECFEF3] p-4 shadow-[0_10px_30px_rgba(22,163,74,0.09)] transition-all duration-300 hover:-translate-y-1 hover:border-[#22C55E] hover:shadow-[0_18px_42px_rgba(22,163,74,0.20)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 sm:p-5"
                  >
                    {/* Subtle green glow sweep */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.24)_0%,transparent_70%)] blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#22C55E] via-[#16A34A] to-[#128C7E] transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div className="relative flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white shadow-[0_8px_22px_rgba(22,163,74,0.34)] transition-transform duration-300 group-hover:scale-105">
                        <WhatsAppIcon className="h-6 w-6" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#15803D]">
                          WhatsApp Direct
                        </p>
                        <p className="mt-0.5 text-[14.5px] font-bold leading-snug text-[#101A40] sm:text-[15.5px]">
                          Chat with our team on WhatsApp
                        </p>
                      </div>
                    </div>

                    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#BBF7D0] bg-white text-[#16A34A] transition-all duration-300 group-hover:border-[#16A34A] group-hover:bg-[#16A34A] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </ContactCardWrapper>

                {/* EMAIL PREMIUM INTERACTIVE CARD WITH COPY BUTTON */}
                <ContactCardWrapper delay={0.12}>
                  <div className="group relative flex h-full flex-col justify-between gap-3.5 overflow-hidden rounded-2xl border border-[#DCE5F4] bg-white/95 p-4 shadow-[0_10px_30px_rgba(16,26,64,0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0875EE]/45 hover:shadow-[0_18px_42px_rgba(8,117,238,0.12)] sm:p-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#0875EE] via-[#5EA8FF] to-[#101A40] transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="flex min-w-0 items-center justify-between gap-3 focus:outline-none"
                    >
                      <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0868E8] to-[#2E8FFF] text-white shadow-[0_8px_20px_rgba(8,104,232,0.28)] transition-transform duration-300 group-hover:scale-105">
                          <Mail className="h-5 w-5" strokeWidth={1.9} />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#0875EE]">
                            Official Email
                          </p>
                          <p className="mt-0.5 truncate text-[14px] font-bold text-[#101A40] transition-colors group-hover:text-[#0875EE] sm:text-[15.5px]">
                            {SITE_CONFIG.email}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94A3B8] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0875EE]" />
                    </a>

                    <div className="flex items-center justify-between border-t border-[#EEF2F7] pt-3">
                      <span className="text-[12px] text-[#64748B]">
                        Prefer email? Copy address
                      </span>
                      <CopyEmailButton email={SITE_CONFIG.email} />
                    </div>
                  </div>
                </ContactCardWrapper>
              </div>

              {/* Three Compact Trust-Building Highlights (Desktop sidebar) */}
              <div className="hidden space-y-3 border-t border-[#E2E8F4] pt-6 lg:block">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748B]">
                  Why Work With Us
                </p>
                <div className="space-y-3 pt-1">
                  {TRUST_HIGHLIGHTS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.1 + idx * 0.08,
                          ease: EASE_PREMIUM,
                        }}
                        className="group flex items-start gap-3.5 rounded-xl border border-transparent p-2.5 transition-colors hover:border-[#DCE5F4] hover:bg-white/80"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE7FA] bg-[#EEF5FF] text-[#0875EE] transition-colors group-hover:bg-[#0875EE] group-hover:text-white">
                          <Icon className="h-4 w-4" strokeWidth={1.9} />
                        </span>
                        <div>
                          <p className="text-[14px] font-bold text-[#101A40]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[13px] leading-[1.5] text-[#64748B]">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN — Premium White Glass-Style Form Card */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.56, delay: 0.08, ease: EASE_PREMIUM }}
              className="relative overflow-hidden rounded-2xl border border-[#DCE5F4]/90 bg-white/88 p-5 shadow-[0_20px_60px_rgba(16,26,64,0.08)] backdrop-blur-xl sm:p-8 lg:col-span-7 lg:p-10"
            >
              {/* Top subtle electric-blue hairline accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#101A40] via-[#0875EE] to-[#5EA8FF]"
              />

              <div className="mb-6 border-b border-[#EEF2F7] pb-4 sm:mb-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0875EE]">
                  Project Enquiry
                </p>
                <h2 className="mt-1.5 text-[21px] font-extrabold tracking-[-0.025em] text-[#101A40] sm:text-[24px]">
                  Tell us about your project
                </h2>
              </div>

              <Suspense
                fallback={
                  <div className="h-[520px] animate-pulse rounded-xl bg-[#F0F4FA]" />
                }
              >
                <ContactForm />
              </Suspense>
            </motion.div>
          </div>

          {/* Mobile/Tablet Compact Trust Highlights Row */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:hidden">
            {TRUST_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: EASE_PREMIUM,
                  }}
                  className="flex items-start gap-3 rounded-xl border border-[#E2E8F2] bg-white/90 p-4 shadow-[0_4px_16px_rgba(16,26,64,0.03)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EEF5FF] text-[#0875EE]">
                    <Icon className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-bold text-[#101A40]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#64748B]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
