import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STAGES: {
  stage: string;
  title: ReactNode;
  alt: string;
  description: ReactNode;
  status: string;
  icon: string;
  current?: boolean;
}[] = [
  {
    stage: "STAGE 0",
    title: "Briefing standard",
    alt: "Briefing standard",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Today: our principles,</span>
        <br className="hidden xl:inline" /> no market claims.
      </>
    ),
    status: "Current",
    icon: "/images/market-briefings/icons/stage-0.svg",
    current: true,
  },
  {
    stage: "STAGE 1",
    title: "Single briefings",
    alt: "Single briefings",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Reviewed briefings with</span>
        <br className="hidden xl:inline" /> tables.
      </>
    ),
    status: "Not yet",
    icon: "/images/market-briefings/icons/stage-1.svg",
  },
  {
    stage: "STAGE 2",
    title: "Browse & filter",
    alt: "Browse & filter",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Search across</span>
        <br className="hidden xl:inline" /> published briefings.
      </>
    ),
    status: "Not yet",
    icon: "/images/market-briefings/icons/stage-2.svg",
  },
  {
    stage: "STAGE 3",
    title: "Comparisons",
    alt: "Comparisons",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Like-for-like markets</span>
        <br className="hidden xl:inline" /> side by side.
      </>
    ),
    status: "Not yet",
    icon: "/images/market-briefings/icons/stage-3.svg",
  },
  {
    stage: "STAGE 4",
    title: "Data files",
    alt: "Data files",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Licensed files with a</span>
        <br className="hidden xl:inline" /> data dictionary.
      </>
    ),
    status: "Not yet",
    icon: "/images/market-briefings/icons/stage-4.svg",
  },
  {
    stage: "STAGE 5",
    title: (
      <>
        Enterprise
        <br />
        analytics
      </>
    ),
    alt: "Enterprise analytics",
    description: (
      <>
        <span className="xl:whitespace-nowrap">A separate product. Not</span>
        <br className="hidden xl:inline" /> offered here.
      </>
    ),
    status: "Out of scope",
    icon: "/images/market-briefings/icons/stage-5.svg",
  },
];

/** Section 12 — What opens when (Each stage opens only once it's proven) */
export default function WhatOpensWhen() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
              / What opens when
            </p>

            <SplitText
              as="h2"
              text="Each stage opens only once it's proven"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[660px] text-[15px] leading-[26px] text-[#B7CCCD] lg:text-[17px] lg:leading-[28.05px] lg:whitespace-nowrap">
              Briefings, filters, comparisons and data files each need their own
              reviews first.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:mt-[64px] lg:grid-cols-6">
          {STAGES.map((item, idx) => (
            <Reveal key={item.alt} delay={idx * 45} className="h-full">
              <li
                className={`flex h-full min-h-[207px] flex-col justify-between rounded-[16px] border p-4 min-[1400px]:p-[21px] ${
                  item.current
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5 shrink-0"
                    />
                    <span
                      className={`text-[12px] font-bold leading-[16.39px] ${
                        item.current ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                      }`}
                    >
                      {item.stage}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[16px] font-bold leading-[22px] text-white min-[1400px]:text-[17px] min-[1400px]:leading-[23.22px]">
                    {item.title}
                  </h3>

                  <p
                    className={`mt-2 text-[13px] leading-[19.5px] min-[1400px]:text-[14px] min-[1400px]:leading-[21px] ${
                      item.current ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div className="mt-5">
                  <span
                    className={`inline-flex h-[26px] items-center rounded-full px-2.5 text-[12px] font-bold leading-[16.39px] ${
                      item.current
                        ? "bg-[#00C8B8] text-[#07282C]"
                        : "bg-white/[0.08] text-[#C9DADB]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
