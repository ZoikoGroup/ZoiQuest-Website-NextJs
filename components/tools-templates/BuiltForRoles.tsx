import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROLES: {
  title: ReactNode;
  alt: string;
  description: ReactNode;
  image: string;
  icon: string;
}[] = [
  {
    title: "Editors",
    alt: "Editors",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Content briefs, refresh</span>
        <br className="hidden xl:inline" /> plans and FAQ reviews.
      </>
    ),
    image: "/images/tools-templates/role-editors.webp",
    icon: "/images/tools-templates/icons/role-editors.svg",
  },
  {
    title: (
      <>
        SEO &amp; AEO
        <br />
        specialists
      </>
    ),
    alt: "SEO & AEO specialists",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Technical worksheets and</span>
        <br className="hidden xl:inline" /> answer logs.
      </>
    ),
    image: "/images/tools-templates/role-seo-aeo.webp",
    icon: "/images/tools-templates/icons/role-seo-aeo.svg",
  },
  {
    title: "Researchers",
    alt: "Researchers",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Method sheets, provenance</span>
        <br className="hidden xl:inline" /> and experiments.
      </>
    ),
    image: "/images/tools-templates/role-researchers.webp",
    icon: "/images/tools-templates/icons/role-researchers.svg",
  },
  {
    title: "Analysts",
    alt: "Analysts",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Readouts that keep</span>
        <br className="hidden xl:inline" /> definitions honest.
      </>
    ),
    image: "/images/tools-templates/role-analysts.webp",
    icon: "/images/tools-templates/icons/role-analysts.svg",
  },
  {
    title: "Program leaders",
    alt: "Program leaders",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Executive reports and</span>
        <br className="hidden xl:inline" /> action trackers.
      </>
    ),
    image: "/images/tools-templates/role-leaders.webp",
    icon: "/images/tools-templates/icons/role-leaders.svg",
  },
];

/** Section 04 — Who they're for (Built for the people doing the work) */
export default function BuiltForRoles() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Who they&apos;re for
              </p>

              <SplitText
                as="h2"
                lines={["Built for the people doing", "the work"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Each template names the role that usually owns it.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-5">
          {ROLES.map((card, index) => (
            <Reveal key={card.alt} delay={index * 50}>
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                <div className="relative aspect-[233/175] w-full">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1400px) 235px, (min-width: 1024px) 19vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4 min-[1400px]:p-[22px]">
                  <div className="flex min-h-[48px] items-start gap-2.5 min-[1400px]:min-h-[52px]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <h3 className="text-[17px] font-bold leading-[24px] text-[#0C2E30] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                      {card.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[13.5px] font-normal leading-[21.5px] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px]">
                    {card.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
