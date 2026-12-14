"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Can this tell me what caused my drop?",
    answer: (
      <>
        No. Search interest, product discovery and completed sales are different
        things, and each is measured on its
        <br className="hidden md:inline" /> own terms.
      </>
    ),
  },
  {
    question: "Is one “visibility score” available?",
    answer:
      "No. Organic search, results-page appearances, AI answers and referrals are measured in different units and are never collapsed into a single synthetic score.",
  },
  {
    question: "Why is the latest data marked preliminary?",
    answer:
      "Recent days may still be incomplete or subject to provider-side revisions. Incomplete windows are flagged as preliminary until finalized.",
  },
  {
    question: "Do clicks equal visitors?",
    answer:
      "No. Clicks are provider-reported selections from a search surface within the chosen property and scope, not unique site visitors or completed conversions.",
  },
  {
    question: "What if the evidence doesn’t match?",
    answer:
      "Differences can reflect aggregation rules, mix changes, coverage gaps or provider-side anomalies. Each signal is shown with its own denominator and limits rather than forcing a single explanation.",
  },
  {
    question: "Is any number on this page real?",
    answer:
      "No. The specimens, charts, tables and summary cards on this page are illustrative placeholders showing how evidence, maturity and limits are structured.",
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
              const panelId = `evc-faq-${idx}`;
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
                      src="/images/explain-visibility-changes/icons/faq-chevron.svg"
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
