import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-[#101A40] text-white">
      {/* Subtle electric-blue accent top hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0868E8] to-transparent opacity-85"
      />
      {/* Ambient navy/blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.22)_0%,transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(46,143,255,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-90 focus:outline-none"
              aria-label="Praman Infotech Home"
            >
              <Image
                src="/images/logo-dark.png"
                alt="Praman Infotech"
                width={176}
                height={40}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-xs text-[14.5px] leading-[1.68] text-[#B6C2DC]">
              We design and build modern websites, web applications, and
              reliable digital solutions that help businesses grow.
            </p>
            <Link
              href="/contact"
              className="btn-lift group mt-6 inline-flex items-center gap-1.5 rounded-sm border border-[#2E8FFF]/40 bg-[#0868E8]/15 px-4 py-2 text-[13.5px] font-semibold text-[#8CC2FF] hover:border-[#2E8FFF] hover:bg-[#0868E8] hover:text-white"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex text-[14px] text-[#CBD5E8] transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-[14px] text-[#CBD5E8] transition-colors duration-200 hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-[14px] text-[#CBD5E8]">
              <li>
                <p className="text-[12px] text-white/50">WhatsApp</p>
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2.5 text-[#E2E8F4] transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                  <span>Chat with our team on WhatsApp</span>
                </a>
              </li>
              <li>
                <p className="text-[12px] text-white/50">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1 inline-flex items-start gap-2.5 text-[#E2E8F4] transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#359BFF]" />
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#69B0FF] transition-colors hover:text-white"
                >
                  <span>Send a project enquiry</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-[13px] text-white/45 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-white/40">Turning ideas into digital experiences.</p>
        </div>
      </div>
    </footer>
  );
}
