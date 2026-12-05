"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What can be compared?",
    answer: (
      <>
        No. Search interest, product discovery and completed sales are different
        things, and each is measured on its
        <br className="hidden md:inline" /> own terms.
      </>
    ),
  },
  {
    question: "Why is a country or source missing?",
    answer:
      "A market or source appears only where verified, rights-cleared and eligible observations exist within the selected period and sample.",
  },
  {
    question: "Is language the same as country?",
    answer:
      "No. Language is an explicit query or content variant, while country refers to the national market grouping. One language can span many countries, and one country can include many languages.",
  },
  {
    question: "Can AI-answer data be compared across countries?",
    answer:
      "Only when provider, sample, period, language and method version match across both markets. Any mismatch blocks the comparison and surfaces a clear explanation.",
  },
  {
    question: "Does a difference mean performance changed?",
    answer:
      "No. Differences can stem from wording, provider interfaces, sampling rights, device mix or calendar windows rather than a market-performance shift.",
  },
  {
    question: "Is any figure on this page real?",
    answer:
      "No. Every table, control, badge and coverage matrix on this page uses masked placeholder specimens to illustrate governance rules.",
  },
];

/** Section 14 — FAQ (Asked and answered) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[14.8px] text-center">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">
                Questions, answered plainly
              </span>
            </p>
            <SplitText
              as="h2"
              text="Asked and answered"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#07282C] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `cc-faq-${idx}`;
              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#07282C]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/compare-countries/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className={`size-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="max-w-[790px] px-1 pb-[22px]">
                      <p className="text-[15px] leading-6 text-[#4A5F62]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
