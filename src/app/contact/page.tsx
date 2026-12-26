import { ContactExperience } from "@/components/ContactExperience";
import { PageEnter } from "@/components/MotionProvider";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Have a project in mind? Message Praman Infotech directly on WhatsApp or email us at pramaninfotech1@gmail.com.",
  path: "/contact",
  ogDescription:
    "Let's Build Something Together. Tell Praman Infotech about your next digital project.",
});

export default function ContactPage() {
  return (
    <PageEnter>
      <ContactExperience />
    </PageEnter>
  );
}
