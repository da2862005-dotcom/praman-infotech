import type { TechLogoKey } from "@/data/technologies";

export function TechLogo({
  name,
  className = "h-7 w-7",
}: {
  name: TechLogoKey;
  className?: string;
}) {
  switch (name) {
    case "html":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M6 4h20l-1.8 20.6L16 27l-8.2-2.4L6 4z" />
          <path fill="#EF652A" d="M16 5.7v19.5l6.6-1.9L24.1 5.7H16z" />
          <path fill="#FFF" d="M16 12.6h-4.4l-.3-3.1H16V6.5H8.1l.8 9.2H16v-3.1zm0 8l-3.4-.9-.2-2.4h-3l.4 4.7 6.2 1.7v-3.1z" />
          <path fill="#EBEBEB" d="M16 12.6v3.1h3.8l-.4 4-3.4.9v3.1l6.2-1.7.8-9.4H16zm0-6.1v3h7.6l.3-3H16z" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M6 4h20l-1.8 20.6L16 27l-8.2-2.4L6 4z" />
          <path fill="#33A9DC" d="M16 5.7v19.5l6.6-1.9L24.1 5.7H16z" />
          <path fill="#FFF" d="M16 12.5H9.1l.2 3H16v-3zm-6.4 5l.4 4.5 6 1.7v-3.1l-3.3-.9-.2-2.2H9.6z" />
          <path fill="#EBEBEB" d="M16 6.5v3h7.5l-.3 3H16v3h6.9l-.5 6.4L16 23.7v-3.1l3.4-.9.3-3.2H16V6.5z" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="3" fill="#F7DF1E" />
          <path
            fill="#101A40"
            d="M17.2 22.8c.5.9 1.2 1.5 2.4 1.5 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.8l-.7-.3c-1.9-.8-3.1-1.8-3.1-3.9 0-1.9 1.5-3.4 3.8-3.4 1.6 0 2.8.6 3.7 2l-2 1.3c-.4-.8-.9-1.1-1.7-1.1-.8 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.2.9 3.4 1.9 3.4 4 0 2.3-1.8 3.6-4.2 3.6-2.4 0-3.9-1.1-4.6-2.6l2-1.2zm-8.6.2c.4.7.8 1.3 1.7 1.3.8 0 1.4-.3 1.4-1.6v-8.8h2.6v8.9c0 2.7-1.6 3.9-3.9 3.9-2.1 0-3.3-1.1-3.9-2.4l2.1-1.3z"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#0868E8" />
          <g fill="none" stroke="#0868E8" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12" ry="4.6" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#101A40" />
          <path d="M11 22V10h2.1l8.7 12.2" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 10v7.5" fill="none" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#06B6D4"
            d="M16 8.5c-3.5 0-5.7 1.7-6.6 5.2 1.3-1.7 2.8-2.4 4.6-1.9 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.7 2.7 5.9 2.7 3.5 0 5.7-1.7 6.6-5.2-1.3 1.7-2.8 2.4-4.6 1.9-1-.2-1.7-1-2.5-1.8-1.3-1.3-2.7-2.7-5.9-2.7zM9.4 16.3c-3.5 0-5.7 1.7-6.6 5.2 1.3-1.7 2.8-2.4 4.6-1.9 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.7 2.7 5.9 2.7 3.5 0 5.7-1.7 6.6-5.2-1.3 1.7-2.8 2.4-4.6 1.9-1-.2-1.7-1-2.5-1.8-1.3-1.3-2.7-2.7-5.9-2.7z"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#339933" d="M16 3.5l11 6.3v12.4L16 28.5 5 22.2V9.8L16 3.5z" />
          <path fill="#FFFFFF" d="M16 8.8l6.5 3.7v7.5L16 23.7l-6.5-3.7v-7.5L16 8.8z" opacity="0.2" />
          <text x="16" y="19.2" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="system-ui, sans-serif">JS</text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#F2F4F8" stroke="#D5DCE8" />
          <text x="16" y="20" textAnchor="middle" fill="#101A40" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">ex</text>
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M15.8 4c-5.8 0-5.4 2.5-5.4 2.5v2.6h5.5v.8H8.2S4 9.5 4 15.4s3.7 5.7 3.7 5.7h2.2v-2.8s-.1-3.7 3.6-3.7h5.4s3.5.1 3.5-3.4V7.3S22.9 4 15.8 4zm-2.9 2.1a1 1 0 110 2 1 1 0 010-2z"
          />
          <path
            fill="#FFD43B"
            d="M16.2 28c5.8 0 5.4-2.5 5.4-2.5v-2.6h-5.5v-.8h7.7s4.2.4 4.2-5.5-3.7-5.7-3.7-5.7h-2.2v2.8s.1 3.7-3.6 3.7h-5.4s-3.5-.1-3.5 3.4v3.9S9.1 28 16.2 28zm2.9-2.1a1 1 0 110-2 1 1 0 010 2z"
          />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#47A248"
            d="M16.1 3.5s6.9 6.1 6.9 13.7c0 5.4-3.7 8.8-6.4 10.1l-.5 1.7h-.7l-.3-1.8c-2.8-1.4-6.1-4.8-6.1-10C9 9.7 16.1 3.5 16.1 3.5z"
          />
          <path fill="#C2E6C1" d="M16 4.7v22.4c2.4-1.3 5.8-4.4 5.8-9.7 0-6.5-5.8-12.7-5.8-12.7z" opacity="0.35" />
          <path fill="#FFFFFF" d="M15.7 12h.8v14h-.8z" opacity="0.7" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#336791" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12.5 21.5v-10c0-1.5 1.4-2.5 3.4-2.5 2.4 0 4.1 1.4 4.1 3.8 0 2.5-1.7 3.9-4.1 3.9h-3.4"
          />
          <path fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" d="M19.5 17.5c1.5 1 2 2.5 1.5 4.2" opacity="0.85" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="4" fill="#EAF2FE" />
          <ellipse cx="16" cy="11.5" rx="7.5" ry="2.8" fill="#00758F" />
          <path d="M8.5 11.5v4.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-4.5" fill="none" stroke="#00758F" strokeWidth="1.8" />
          <path d="M8.5 16v4.5c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V16" fill="none" stroke="#F29111" strokeWidth="1.8" />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#F24E1E" d="M11 4h5v8h-5a4 4 0 010-8z" />
          <path fill="#FF7262" d="M16 4h5a4 4 0 010 8h-5V4z" />
          <path fill="#A259FF" d="M11 12h5v8h-5a4 4 0 010-8z" />
          <circle cx="20" cy="16" r="4" fill="#1ABCFE" />
          <path fill="#0ACF83" d="M11 20h5v4a4 4 0 01-8 0c0-2.2 1.3-4 3-4z" />
        </svg>
      );
    case "photoshop":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#001E36" />
          <text x="16" y="21" textAnchor="middle" fill="#31A8FF" fontSize="13.5" fontWeight="700" fontFamily="system-ui, sans-serif">Ps</text>
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#101A40"
            d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 5.5 3.6 10.2 8.5 11.9.6.1.8-.3.8-.6v-2.1c-3.5.8-4.2-1.5-4.2-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1-.3 3.4 1.3 1-.3 2.1-.4 3.1-.4s2.1.1 3.1.4c2.4-1.6 3.4-1.3 3.4-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.9.6 5-1.7 8.5-6.4 8.5-11.9C28.5 9.1 22.9 3.5 16 3.5z"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#101A40" d="M16 5.5L28 26H4L16 5.5z" />
        </svg>
      );
    case "netlify":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#00C7B7" d="M16 3.5L28.5 16 16 28.5 3.5 16 16 3.5z" opacity="0.2" />
          <path fill="none" stroke="#00AD9F" strokeWidth="1.9" d="M16 4.8L27.2 16 16 27.2 4.8 16 16 4.8z" />
          <path fill="none" stroke="#00AD9F" strokeWidth="1.6" d="M10.5 10.5l11 11M21.5 10.5l-11 11M16 4.8v22.4" />
        </svg>
      );
    case "render":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#0D1117" />
          <path
            fill="#FFFFFF"
            d="M21.8 9.2a4.8 4.8 0 00-4.7 3.9 4.5 4.5 0 01-4.4 3.6H9.4v6.1h4.1v-2.4a1.6 1.6 0 011.6-1.6h1.6a4.8 4.8 0 105.1-9.6z"
          />
        </svg>
      );
    case "cloudflare":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#F38020"
            d="M22.2 21.5l.6-2c.3-1 .1-1.9-.5-2.5-.6-.6-1.5-.9-2.5-.9l-9.2.1a.4.4 0 01-.4-.4c0-.2.2-.4.4-.4l9.3-.1c1.3 0 2.5-.9 2.9-2.1l.4-1.2a.4.4 0 00-.1-.4A6.2 6.2 0 0011.4 13a3 3 0 00-2-.5 3.1 3.1 0 00-2.8 3.2c0 .2 0 .4.1.6A4.1 4.1 0 003 20.4c0 .4.1.8.2 1.1h19z"
          />
          <path
            fill="#FAAE40"
            d="M24.2 14.2h-.3c-.1 0-.2.1-.2.2l-.4 1.3c-.3 1-.1 1.9.5 2.5.6.6 1.5.9 2.5.9h2.2c.2 0 .4.2.4.4 0 .2-.1.4-.3.4l-2.3.1c-1.3 0-2.5.9-2.9 2.1h5.6a.6.6 0 00.6-.4 4.3 4.3 0 00-5.4-7.5z"
          />
        </svg>
      );
    case "framer":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#101A40" d="M8 4h16v8h-8L8 4z" />
          <path fill="#0875EE" d="M8 12h8l8 8H8v-8z" />
          <path fill="#5EA8FF" d="M8 20h8v8l-8-8z" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#0868E8"
            d="M23.6 15.2a6.4 6.4 0 00-12.4-1.7A5 5 0 0010 23.4h13.1a4.2 4.2 0 00.5-8.2z"
            opacity="0.16"
          />
          <path
            fill="none"
            stroke="#0868E8"
            strokeWidth="1.9"
            strokeLinejoin="round"
            d="M23.6 15.2a6.4 6.4 0 00-12.4-1.7A5 5 0 0010 23.4h13.1a4.2 4.2 0 00.5-8.2z"
          />
        </svg>
      );
  }
}
