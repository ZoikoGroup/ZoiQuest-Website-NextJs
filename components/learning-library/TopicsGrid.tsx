import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TOPICS: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "SEO",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Crawling, indexing, signals, structured data and
        </span>
        <br className="hidden lg:inline" /> reporting terms.
      </>
    ),
    icon: "/images/learning-library/icons/topic-1.svg",
  },
  {
    title: "AEO",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Answer engines, evidence-backed answers and
        </span>
        <br className="hidden lg:inline" /> provider rules.
      </>
    ),
    icon: "/images/learning-library/icons/topic-2.svg",
  },
  {
    title: "GEO",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Generative discovery, uncertainty and careful
        </span>
        <br className="hidden lg:inline" /> observation.
      </>
    ),
    icon: "/images/learning-library/icons/topic-3.svg",
  },
  {
    title: "Data & provenance",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Who said it, how current it is and what you&apos;re
        </span>
        <br className="hidden lg:inline" /> allowed to reuse.
      </>
    ),
    icon: "/images/learning-library/icons/topic-4.svg",
  },
  {
    title: "Measurement",
    description: "Reproducible logs and reporting with honest limits.",
    icon: "/images/learning-library/icons/topic-5.svg",
  },
  {
    title: "Accessibility & upkeep",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Captions, transcripts and keeping guidance
        </span>
        <br className="hidden lg:inline" /> current.
      </>
    ),
    icon: "/images/learning-library/icons/topic-6.svg",
  },
];

/** Section 04 — Topics (Six topics, from first steps to advanced) */
export default function TopicsGrid() {
  return (
    <section
      id="topics"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[580px] min-[1400px]:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / Topics
              </p>

              <SplitText
                as="h2"
                lines={["Six topics, from first steps to", "advanced"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#B7CCCD] lg:text-[17px] lg:leading-[28.05px]">
              <span className="min-[1400px]:whitespace-nowrap">
                Lessons appear under each topic as they&apos;re reviewed and
                published.
              </span>
              <br className="hidden min-[1400px]:inline" /> Nothing is listed
              before it&apos;s ready.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
          {TOPICS.map((card, index) => (
            <Reveal key={card.title} delay={index * 50}>
              <div className="flex min-h-[190px] flex-col rounded-[18px] border border-[#1E4448] bg-[#133236] p-5 min-[1400px]:p-[25px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#1B4A4F]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <span className="inline-flex h-[26px] items-center rounded-full bg-[#FFF4D6]/[0.12] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#FFF4D6]">
                    In preparation
                  </span>
                </div>

                <h3 className="mt-3.5 text-[19px] font-bold leading-[25.95px] tracking-normal text-white">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-[15px] font-normal leading-[23.25px] tracking-normal text-[#B7CCCD]">
                  {card.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
