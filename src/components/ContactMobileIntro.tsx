"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { EASE_PREMIUM } from "./MotionProvider";

const MOBILE_PARTICLES = [
  { left: "10%", top: "24%", size: 4, duration: 8, delay: 0 },
  { left: "26%", top: "74%", size: 3, duration: 10, delay: 0.9 },
  { left: "58%", top: "18%", size: 4, duration: 9, delay: 0.4 },
  { left: "82%", top: "68%", size: 3.5, duration: 11, delay: 1.2 },
  { left: "90%", top: "30%", size: 3, duration: 8.5, delay: 0.6 },
];

export function ContactMobileIntro() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="lg:hidden">
      {/* 1. Mobile Navy-to-Royal-Blue Gradient Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1330] via-[#101A40] to-[#084EB8] px-5 pb-14 pt-10 text-white">
        {/* Subtle grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-35"
        />

        {/* Ambient glowing blue orbs */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { scale: [1, 1.09, 1], opacity: [0.38, 0.6, 0.38] }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(56,160,255,0.55)_0%,transparent_70%)] blur-2xl"
        />
        <motion.div
          aria-hidden="true"
          animate={
            prefersReduced
              ? undefined
              : { opacity: [0.22, 0.4, 0.22] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.5)_0%,transparent_70%)] blur-2xl"
        />

        {/* Lightweight floating blue particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {MOBILE_PARTICLES.map((p, idx) => (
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
                  : { y: [0, -12, 0], opacity: [0.28, 0.8, 0.28] }
              }
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-[#7CC0FF] shadow-[0_0_10px_rgba(124,192,255,0.9)]"
            />
          ))}
        </div>

        {/* Hero Copy */}
        <div className="relative">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#B8D9FF] backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#5EA8FF]" />
            Contact
          </motion.span>

          <h1 className="mt-4 text-[30px] font-extrabold leading-[1.1] tracking-[-0.032em] text-white min-[390px]:text-[33px]">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_PREMIUM }}
              className="block"
            >
              Let&apos;s Build Something
            </motion.span>
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_PREMIUM }}
              className="block bg-gradient-to-r from-[#80C2FF] via-[#FFFFFF] to-[#98CEFF] bg-clip-text text-transparent"
            >
              Together.
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASE_PREMIUM }}
            className="mt-3 max-w-xs text-[14.5px] leading-[1.58] text-[#D2E2FA]"
          >
            Have a project in mind? Let&apos;s make it happen.
          </motion.p>
        </div>

        {/* Crisp bottom accent line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#5EA8FF] to-transparent opacity-80"
        />
      </section>

      {/* 2. Two Overlapping Premium Interactive Contact Option Cards */}
      <div className="relative z-10 -mt-8 px-4">
        <div className="grid grid-cols-2 gap-3">
          {/* WhatsApp Card (no phone number displayed publicly!) */}
          <motion.a
            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.24, ease: EASE_PREMIUM }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            className="group flex flex-col justify-between rounded-xl border border-[#DCFCE7] bg-white p-4 shadow-[0_10px_28px_rgba(16,26,64,0.08)] transition-shadow active:shadow-[0_4px_14px_rgba(16,26,64,0.08)]"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#16A34A] transition-transform duration-200 group-active:scale-95">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-colors group-active:text-[#16A34A]" />
            </div>
            <div className="mt-4">
              <p className="text-[14px] font-bold text-[#101A40]">WhatsApp</p>
              <p className="mt-0.5 text-[12px] leading-snug text-[#6B7280]">
                Chat with our team
              </p>
            </div>
          </motion.a>

          {/* Email Card */}
          <motion.a
            href={`mailto:${SITE_CONFIG.email}`}
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.3, ease: EASE_PREMIUM }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            className="group flex flex-col justify-between rounded-xl border border-[#DCE7FA] bg-white p-4 shadow-[0_10px_28px_rgba(16,26,64,0.08)] transition-shadow active:shadow-[0_4px_14px_rgba(16,26,64,0.08)]"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF2FE] text-[#0868E8] transition-transform duration-200 group-active:scale-95">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-colors group-active:text-[#0868E8]" />
            </div>
            <div className="mt-4">
              <p className="text-[14px] font-bold text-[#101A40]">Email</p>
              <p className="mt-0.5 text-[12px] leading-snug text-[#6B7280]">
                Send us an email
              </p>
            </div>
          </motion.a>
        </div>

        {/* Compact email copy bar */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.36, ease: EASE_PREMIUM }}
          className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-[#E6EAF2] bg-[#FAFBFD] px-3.5 py-2.5"
        >
          <span className="truncate text-[12.5px] font-medium text-[#4B5563]">
            {SITE_CONFIG.email}
          </span>
          <CopyEmailButton email={SITE_CONFIG.email} />
        </motion.div>
      </div>
    </div>
  );
}
