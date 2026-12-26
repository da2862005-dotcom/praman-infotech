import Image from "next/image";
import { CLIENT_LOGOS, type ClientLogoItem } from "@/data/clients";
import { Reveal } from "./MotionProvider";

function LogoTile({
  client,
  isClone = false,
  className = "",
}: {
  client: ClientLogoItem;
  isClone?: boolean;
  className?: string;
}) {
  const imageEl = (
    <div
      className={`flex h-[84px] w-[196px] shrink-0 items-center justify-center rounded-sm border border-[#E6EAF2]/85 bg-white px-5 transition-all duration-300 hover:border-[#0868E8]/35 hover:shadow-[0_6px_20px_rgba(16,26,64,0.05)] sm:h-[96px] sm:w-[232px] sm:px-6 ${
        client.websiteUrl ? "" : className
      }`}
    >
      <Image
        src={client.logo}
        alt={isClone ? "" : client.alt}
        width={client.width}
        height={client.height}
        loading="eager"
        decoding="async"
        className={`w-auto max-w-full object-contain ${
          client.visualClass || "h-9 sm:h-10"
        }`}
        draggable={false}
      />
    </div>
  );

  if (client.websiteUrl) {
    return (
      <a
        href={client.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isClone ? undefined : `Visit ${client.name}`}
        tabIndex={isClone ? -1 : undefined}
        className={`shrink-0 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0868E8] focus-visible:ring-offset-2 ${className}`}
      >
        {imageEl}
      </a>
    );
  }

  return imageEl;
}

export function ClientLogoMarquee() {
  // Repeat each base group twice per half-track so even ultrawide viewports have zero blank gap
  const trackHalf = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      aria-labelledby="clients-heading"
      className="relative overflow-hidden border-b border-[#E6EAF2] bg-[#F6F8FC]/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
              Our Clients &amp; Partners
            </p>
            <h2
              id="clients-heading"
              className="mt-3 text-3xl font-extrabold tracking-[-0.032em] text-[#101A40] sm:text-4xl"
            >
              Businesses We&apos;ve Worked With.
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#777777]">
              Building digital experiences together.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Full-width seamless infinite marquee */}
      <div className="marquee-viewport mt-11 sm:mt-12">
        <div className="marquee-track">
          {/* Primary loop half */}
          <div className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
            {trackHalf.map((client, idx) => (
              <LogoTile
                key={`primary-${client.id}-${idx}`}
                client={client}
                isClone={idx >= CLIENT_LOGOS.length}
                className={idx >= CLIENT_LOGOS.length ? "marquee-clone" : ""}
              />
            ))}
          </div>
          {/* Seamless duplicate half (hidden from screen readers & reduced-motion static view) */}
          <div
            aria-hidden="true"
            className="marquee-clone flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
          >
            {trackHalf.map((client, idx) => (
              <LogoTile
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
