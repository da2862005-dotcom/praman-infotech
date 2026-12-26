import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./MotionProvider";

interface FinalCTAProps {
  eyebrow?: string;
  heading?: string;
  buttonLabel?: string;
}

export function FinalCTA({
  eyebrow = "Start a project",
  heading = "Have an idea? Let's build it together.",
  buttonLabel = "Let's Talk",
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden border-t border-[#E6EAF2] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-md bg-gradient-to-br from-[#101A40] via-[#0F1B45] to-[#0B2A6B] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.55)_0%,transparent_70%)] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-subtle-grid-dark opacity-45"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#69B0FF]">
                  {eyebrow}
                </p>
                <h2 className="mt-3 text-[28px] font-extrabold tracking-[-0.032em] text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
                  {heading}
                </h2>
              </div>

              <div className="flex w-full shrink-0 flex-wrap items-center gap-4 sm:w-auto">
                <Link
                  href="/contact"
                  className="btn-lift group inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0868E8] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#1976F3] hover:shadow-[0_12px_30px_rgba(8,104,232,0.42)] sm:w-auto"
                >
                  <span>{buttonLabel}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
