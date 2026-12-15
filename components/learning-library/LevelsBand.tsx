import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LEVELS: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Beginner",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          No prior knowledge needed. Defines every term it
        </span>
        <br className="hidden lg:inline" /> uses.
      </>
    ),
    icon: "/images/learning-library/icons/level-1.svg",
  },
  {
    title: "Intermediate",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Assumes the beginner lessons. Introduces hands-
        </span>
        <br className="hidden lg:inline" />
        on checks.
      </>
    ),
    icon: "/images/learning-library/icons/level-2.svg",
  },
  {
    title: "Advanced",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          For practitioners. Covers research methods and
        </span>
        <br className="hidden lg:inline" /> their limits.
      </>
    ),
    icon: "/images/learning-library/icons/level-3.svg",
  },
];

/** Section 05 — Levels (Know what you're signing up for) */
export default function LevelsBand() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Levels
            </p>

            <SplitText
              as="h2"
              text="Know what you're signing up for"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[700px] text-[15px] leading-[26px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Every lesson is labelled with a level, defined by the same
              editorial rules.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:mt-[64px] lg:grid-cols-3">
          {LEVELS.map((card, index) => (
            <Reveal key={card.title} delay={index * 55}>
              <div className="flex min-h-[134px] flex-col rounded-[18px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[25px]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={card.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] shrink-0"
                  />
                  <h3 className="text-[19px] font-bold leading-[25.95px] tracking-normal text-[#0C2E30]">
                    {card.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-[15px] font-normal leading-[23.25px] tracking-normal text-[#51696B]">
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
