import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const POINTS = [
  {
    title: "Clear fields and steps",
    description: "What to fill in, why, and which fields are optional.",
    icon: "/images/tools-templates/icons/tpl-check-1.svg",
  },
  {
    title: 'Sample values marked "Specimen"',
    description: "Example figures are never presented as real data.",
    icon: "/images/tools-templates/icons/tpl-check-2.svg",
  },
  {
    title: 'No "Generate report" button',
    description: "Automation appears only if it's built and tested.",
    icon: "/images/tools-templates/icons/tpl-check-3.svg",
  },
];

/** Section 02 — What a template is (A clear structure. Your facts.) */
export default function WhatATemplateIs() {
  return (
    <section
      id="what-a-template-is"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[410px_1fr] lg:gap-10 min-[1400px]:grid-cols-[528px_648px] min-[1400px]:justify-between">
          <Reveal>
            <div className="relative aspect-[528/422] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/tools-templates/what-template-is.webp"
                alt="A clear structure for templates and your own facts"
                fill
                sizes="(min-width: 1400px) 528px, (min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / What a template is
              </p>

              <SplitText
                as="h2"
                text="A clear structure. Your facts."
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />

              <p className="mt-[15px] text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[15.5px] xl:leading-[26px] min-[1400px]:text-[17px] min-[1400px]:leading-[28.05px]">
                <span className="xl:whitespace-nowrap">
                  Templates save you from a blank page. They don&apos;t run
                  audits, pull live data or write
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  conclusions for you, so every number in a finished report is
                  one you can stand
                </span>
                <br className="hidden xl:inline" /> behind.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {POINTS.map((point) => (
                  <div
                    key={point.title}
                    className="flex items-start gap-3.5 rounded-[14px] border border-[#E3ECEC] bg-white px-[17px] py-[16px]"
                  >
                    <Image
                      src={point.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-bold leading-[21.86px] text-[#0C2E30]">
                        {point.title}
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-[21px] text-[#51696B]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
