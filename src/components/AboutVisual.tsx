"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { EASE_PREMIUM } from "./MotionProvider";

/**
 * Clean architectural visual composition for the About page.
 * Expresses precision, minimalism, and technology with purpose.
 */
export function AboutVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE_PREMIUM }}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-[#E6EAF2] bg-[#101A40]"
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Focused electric blue light gradient */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.55)_0%,transparent_70%)] blur-2xl" />
      <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.28)_0%,transparent_70%)] blur-2xl" />

      {/* Center brand mark & design-engineering composition */}
      <div className="relative flex h-full flex-col justify-between p-7 sm:p-10">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#359BFF]" />
            Design × Engineering
          </div>
          <span className="text-[11px] font-mono text-white/45">PI / 01–04</span>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-10 py-8 backdrop-blur-sm">
            <Image
              src="/images/logo-dark.png"
              alt="Praman Infotech"
              width={260}
              height={58}
              className="h-10 w-auto sm:h-12"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-white/12 pt-5 text-white/80">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-white/45">Focus</p>
            <p className="mt-1 text-sm font-medium">Useful Products</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-white/45">Standard</p>
            <p className="mt-1 text-sm font-medium">Clean &amp; Reliable</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-white/45">Mindset</p>
            <p className="mt-1 text-sm font-medium">Built for Business</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
