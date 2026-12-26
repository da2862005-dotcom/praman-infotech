"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { EASE_PREMIUM } from "./MotionProvider";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E6EAF2]/90 bg-white/82 backdrop-blur-lg shadow-[0_6px_28px_rgba(16,26,64,0.05)]"
          : "border-b border-[#E6EAF2]/40 bg-white/95 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Properly scaled company logo */}
        <Link
          href="/"
          className="relative flex shrink-0 items-center rounded-sm transition-opacity duration-200 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0868E8] focus-visible:ring-offset-4"
          aria-label="Praman Infotech Home"
        >
          <Image
            src="/images/logo.png"
            alt="Praman Infotech"
            width={160}
            height={36}
            priority
            className="h-7 w-auto sm:h-[32px]"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group relative py-1.5 text-[13.5px] font-medium tracking-[-0.005em] transition-colors duration-200 ${
                      isActive
                        ? "text-[#101A40]"
                        : "text-[#6B7280] hover:text-[#101A40]"
                    }`}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.36, ease: EASE_PREMIUM }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#0868E8] to-[#2E8FFF]"
                      />
                    ) : (
                      <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 rounded-full bg-[#0868E8]/60 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className="btn-lift group inline-flex items-center gap-1.5 rounded-sm bg-[#101A40] px-4.5 py-2 text-[13.5px] font-semibold text-white hover:bg-[#0868E8] hover:shadow-[0_8px_22px_rgba(8,104,232,0.28)]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.2}
            />
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E6EAF2] text-[#101A40] transition-colors hover:border-[#0868E8]/40 hover:bg-[#F6F8FC] lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.16 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ opacity: 0, rotate: 45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -45 }}
                transition={{ duration: 0.16 }}
              >
                <Menu className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="overflow-hidden border-t border-[#E6EAF2] bg-white/98 backdrop-blur-lg lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-7xl px-5 pb-7 pt-3 sm:px-8"
            >
              <ul className="divide-y divide-[#F0F3F8]">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: idx * 0.035,
                        ease: EASE_PREMIUM,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between py-4 text-[16px] font-semibold transition-colors ${
                          isActive
                            ? "text-[#0868E8]"
                            : "text-[#101A40] hover:text-[#0868E8]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          className={`text-[12px] font-mono ${
                            isActive ? "text-[#0868E8]" : "text-[#94A3B8]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.2, ease: EASE_PREMIUM }}
                className="pt-6"
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#0868E8] px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0653BC]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
