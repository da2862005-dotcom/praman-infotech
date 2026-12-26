import { PageEnter } from "@/components/MotionProvider";
import { TechnologiesExperience } from "@/components/TechnologiesExperience";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Technologies",
  description:
    "Explore the Praman Infotech technology ecosystem: React, Next.js, Tailwind CSS, Node.js, Express.js, Python, MongoDB, PostgreSQL, Vercel, Netlify, Render, Cloudflare, Figma, and Framer.",
  path: "/technologies",
  ogDescription:
    "Modern frameworks, databases, cloud deployment platforms, and UI/UX design tools powering Praman Infotech projects.",
});

export default function TechnologiesPage() {
  return (
    <PageEnter>
      <TechnologiesExperience />
    </PageEnter>
  );
}
