import { FinalCTA } from "@/components/FinalCTA";
import { PageEnter } from "@/components/MotionProvider";
import { ServicesExperience } from "@/components/ServicesExperience";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Website development, web application development, UI/UX design, digital marketing, SEO optimization, and IT solutions by Praman Infotech.",
  path: "/services",
  ogDescription:
    "Website development, web applications, UI/UX design, digital marketing, SEO, and IT solutions built for business growth.",
});

export default function ServicesPage() {
  return (
    <PageEnter>
      <ServicesExperience />

      <FinalCTA
        eyebrow="Next Step"
        heading="Have a project in mind? Let's discuss."
        buttonLabel="Let's Talk"
      />
    </PageEnter>
  );
}
