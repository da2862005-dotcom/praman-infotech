import { FinalCTA } from "@/components/FinalCTA";
import {
  PageEnter,
  Reveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from "@/components/MotionProvider";
import { TechLogo } from "@/components/TechLogo";
import { TECHNOLOGY_CATEGORIES } from "@/data/technologies";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Technologies",
  description:
    "Explore the modern frontend, backend, database, design, and development tools used by Praman Infotech.",
  path: "/technologies",
  ogDescription:
    "HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, Node.js, Express.js, Python, MongoDB, PostgreSQL, MySQL, Figma, Adobe Photoshop, GitHub, Vercel, and Netlify.",
});

export default function TechnologiesPage() {
  return (
    <PageEnter>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[#E6EAF2] bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(8,104,232,0.08)_0%,transparent_70%)] blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-14 lg:px-10 lg:pb-14 lg:pt-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#0868E8]">
            Technology Stack
          </p>
          <h1 className="mt-3 max-w-3xl text-[34px] font-extrabold tracking-[-0.038em] text-[#101A40] sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
            <TextReveal immediate delay={0.04}>
              Built With Modern Tools.
            </TextReveal>
          </h1>
          <p className="mt-4 max-w-xl text-[16.5px] leading-[1.65] text-[#777777]">
            Reliable frameworks, databases, design software, and deployment
            platforms we work with every day.
          </p>
        </div>
      </section>

      {/* Clean Categorized Technologies */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <div className="space-y-12 lg:space-y-14">
            {TECHNOLOGY_CATEGORIES.map((category, idx) => (
              <div
                key={category.id}
                className={idx > 0 ? "border-t border-[#E6EAF2] pt-10 lg:pt-12" : ""}
              >
                <Reveal>
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <span className="font-mono text-[12px] font-semibold text-[#0868E8]">
                        0{idx + 1}
                      </span>
                      <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#101A40]">
                        {category.title}
                      </h2>
                    </div>

                    <div className="lg:col-span-9">
                      <StaggerGroup className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-4">
                        {category.items.map((tech) => (
                          <StaggerItem key={tech.key}>
                            <div className="group flex items-center gap-3.5 rounded-sm border border-[#E6EAF2] bg-white px-4 py-4 transition-all duration-250 hover:-translate-y-0.5 hover:border-[#0868E8]/45 hover:bg-[#FAFBFD] sm:px-5 sm:py-4.5">
                              <TechLogo
                                name={tech.key}
                                className="h-7 w-7 shrink-0 transition-transform duration-250 group-hover:scale-110 sm:h-8 sm:w-8"
                              />
                              <span className="truncate text-[14.5px] font-semibold text-[#101A40] sm:text-[15px]">
                                {tech.name}
                              </span>
                            </div>
                          </StaggerItem>
                        ))}
                      </StaggerGroup>
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </PageEnter>
  );
}
