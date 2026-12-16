"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    q: "Why are there no briefings yet?",
    a: "Each briefing needs licensed data, a clear method and independent reviews. None has completed that process yet.",
  },
  {
    q: "Will briefings show search volume?",
    a: "Only when actual search count data from a stated, licensed source is available and approved. Relative search-interest indexes (0 to 100) are never converted into volume.",
  },
  {
    q: "Can you compare my country with others?",
    a: "Only when the source, units, category definitions, time window, and collection method all match. Otherwise, the briefing explains why the markets cannot be compared.",
  },
  {
    q: "Do briefings predict what will happen?",
    a: "No. Observed data and calculations are kept strictly apart from interpretation, and no predictive trend or outcome is promised.",
  },
  {
    q: "Can I get private market data for my company?",
    a: "Market briefings cover public-facing research scopes under review, while separate enterprise analytics are outside the scope of these briefings.",
  },
  {
    q: "How current is a briefing?",
    a: "Every briefing keeps collection, extraction, and publish dates separate in its scope strip and carries a dated version and review date.",
  },
];

/** Section 14 — FAQ (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F4F8F8] py-[84px] md:py-[104px] lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal className="text-center">
          <div className="mb-[15px] text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
            / About market briefings
          </div>
          <SplitText
            text="Frequently asked"
            as="h2"
            className="text-[36px] font-bold leading-[41px] tracking-[-0.03em] text-[#0C2E30] md:text-[42px] md:leading-[47px] lg:text-[48px] lg:leading-[53.76px]"
          />
        </Reveal>

        <div className="mx-auto mt-[52px] max-w-[860px] lg:mt-[64px]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal
                key={item.q}
                delay={idx * 40}
                className="border-b border-[#D9E5E5]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[88px] w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:opacity-85 lg:h-[104px] lg:py-0"
                >
                  <span className="text-[17px] font-bold leading-[24px] text-[#0C2E30] lg:text-[19px] lg:leading-[25.95px]">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? "" : "rotate-180"
                    }`}
                  >
                    <Image
                      src="/images/market-briefings/icons/faq-chevron.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="h-5 w-5"
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-7 text-[15px] font-normal leading-[24.75px] tracking-normal text-[#51696B]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
