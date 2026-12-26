import { Suspense } from "react";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ContactMobileIntro } from "@/components/ContactMobileIntro";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PageEnter, TextReveal } from "@/components/MotionProvider";
import { SITE_CONFIG } from "@/data/site";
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
      {/* Mobile-first bespoke hero & quick-action cards (hidden on desktop) */}
      <ContactMobileIntro />

      {/* Desktop Header — Preserved unchanged */}
      <section className="relative hidden overflow-hidden border-b border-[#E6EAF2] bg-white lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.08)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-10 pb-14 pt-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-[54px] font-extrabold leading-[1.06] tracking-[-0.038em] text-[#101A40]">
            <TextReveal immediate delay={0.04}>
              Let&apos;s Build Something Together.
            </TextReveal>
          </h1>
          <p className="mt-4 max-w-xl text-[16.5px] leading-[1.65] text-[#777777]">
            Have a project in mind? Tell us what you need. We&apos;d love to
            hear from you.
          </p>
        </div>
      </section>

      {/* Main Content — Preserved 2-column desktop, compact 1-column mobile */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-8 lg:px-10 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            {/* LEFT SIDE — Desktop only (mobile shows bespoke cards above) */}
            <aside className="hidden lg:col-span-5 lg:block">
              <div className="space-y-8 pr-6">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0868E8]">
                    Get In Touch
                  </p>
                  <h2 className="mt-3 text-[26px] font-bold tracking-[-0.025em] text-[#101A40]">
                    Start a conversation about your next project.
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-[1.68] text-[#777777]">
                    Whether you need a business website, a custom web
                    application, UI/UX design, or digital growth support, fill
                    out the form to open your pre-filled enquiry directly on
                    WhatsApp.
                  </p>
                </div>

                {/* Official WhatsApp & Email Block */}
                <div className="space-y-6 border-t border-[#E6EAF2] pt-7">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#777777]">
                      WhatsApp
                    </p>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 flex items-center gap-3.5"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#F0FDF4] text-[#16A34A] transition-colors group-hover:bg-[#16A34A] group-hover:text-white">
                        <WhatsAppIcon className="h-5 w-5" />
                      </span>
                      <span className="text-[15.5px] font-semibold text-[#101A40] transition-colors group-hover:text-[#15803D]">
                        Chat with our team on WhatsApp
                      </span>
                    </a>
                  </div>

                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#777777]">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="group mt-3 flex items-center gap-3.5"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#EAF2FE] text-[#0868E8] transition-colors group-hover:bg-[#0868E8] group-hover:text-white">
                        <Mail className="h-4.5 w-4.5" />
                      </span>
                      <span className="break-all text-[16px] font-semibold text-[#101A40] transition-colors group-hover:text-[#0868E8]">
                        {SITE_CONFIG.email}
                      </span>
                    </a>

                    <div className="mt-4">
                      <CopyEmailButton email={SITE_CONFIG.email} />
                    </div>
                  </div>
                </div>

                {/* Concise guidance */}
                <div className="border-t border-[#E6EAF2] pt-7">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#777777]">
                    Helpful Details To Include
                  </p>
                  <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-[#5F6B82]">
                    <li>• The type of website or application you need</li>
                    <li>• Any reference links or key goals</li>
                    <li>• Your approximate timeline or budget range</li>
                  </ul>
                </div>
              </div>
            </aside>

            {/* RIGHT SIDE — Enquiry Form (modern rounded card on mobile, preserved on desktop) */}
            <div className="rounded-xl border border-[#E6EAF2] bg-white p-5 shadow-[0_6px_26px_rgba(16,26,64,0.04)] sm:p-7 lg:col-span-7 lg:rounded-md lg:bg-[#FAFBFD]/65 lg:p-10 lg:shadow-none">
              <div className="mb-5 border-b border-[#EEF2F7] pb-3.5 lg:hidden">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0868E8]">
                  Project Enquiry
                </p>
                <h2 className="mt-1 text-[19px] font-bold tracking-[-0.02em] text-[#101A40]">
                  Tell us about your idea
                </h2>
              </div>

              <Suspense
                fallback={
                  <div className="h-[520px] animate-pulse rounded-sm bg-[#F0F4FA]" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </PageEnter>
  );
}
