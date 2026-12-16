import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const EXCLUSIONS: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Certificates",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          We don&apos;t issue course certificates
        </span>
        <br className="hidden lg:inline" /> or badges.
      </>
    ),
    icon: "/images/learning-library/icons/excl-1.svg",
  },
  {
    title: "Enrolment counts",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          No &ldquo;10,000 learners enrolled&rdquo;
        </span>
        <br className="hidden lg:inline" /> figures.
      </>
    ),
    icon: "/images/learning-library/icons/excl-2.svg",
  },
  {
    title: "Completion tracking",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          No progress bars without real
        </span>
        <br className="hidden lg:inline" /> accounts behind them.
      </>
    ),
    icon: "/images/learning-library/icons/excl-3.svg",
  },
  {
    title: '"AI verified" labels',
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Lessons are reviewed by people,
        </span>
        <br className="hidden lg:inline" /> and say so.
      </>
    ),
    icon: "/images/learning-library/icons/excl-4.svg",
  },
];

/** Section 11 — What you won't see here (A library, not a pretend academy) */
export default function WhatWontAppear() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / What you won&apos;t see here
            </p>

            <SplitText
              as="h2"
              text="A library, not a pretend academy"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[600px] text-[15px] leading-[26px] tracking-normal text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              We&apos;d rather show nothing than show something that isn&apos;t
              real.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-4">
          {EXCLUSIONS.map((card, index) => (
            <Reveal key={card.title} delay={index * 55}>
              <div className="flex min-h-[133px] flex-col rounded-[18px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[25px]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5 shrink-0"
                  />
                  <h3 className="text-[18px] font-bold leading-[24.59px] tracking-normal text-[#0C2E30]">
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
