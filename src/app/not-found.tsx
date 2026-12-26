import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-start justify-center px-5 py-28 sm:px-8 lg:px-10 lg:py-36">
      <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
        404
      </p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] text-[#101A40] sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#777777]">
        The page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link
        href="/"
        className="group mt-8 inline-flex items-center gap-2 rounded-sm bg-[#0868E8] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0653BC]"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        <span>Back to Home</span>
      </Link>
    </section>
  );
}
