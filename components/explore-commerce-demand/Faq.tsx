"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Does searching for a product mean people will buy it?",
    answer: (
      <>
        No. Search interest, product discovery and completed sales are different
        things, and each is measured on its
        <br className="hidden lg:inline" /> own terms.
      </>
    ),
  },
  {
    question: "Does this page show live merchant, marketplace or sales data?",
    answer:
      "No. Public specimen cards illustrate structure and labelling only. Private merchant feeds, pricing, orders, returns and account data remain behind the firewall.",
  },
  {
    question: "Can I compare two markets directly?",
    answer:
      "Only when both markets share definitions, units, tax rules, currency basis, category classification and qualifying coverage. Otherwise the comparison is held.",
  },
  {
    question: "Does clean product data guarantee a rich result?",
    answer:
      "No. Clear attributes, distinct variants and consistent feeds support eligibility, but eligibility never guarantees display or any search enhancement.",
  },
  {
    question: "What happens when there is no qualifying data?",
    answer:
      "ZoiQuest marks the state explicitly — Absent, Suppressed, Stale or Small sample — rather than displaying a zero or filling missing values by guesswork.",
  },
  {
    question: "Does ZoiQuest edit listings, bid or upload feeds?",
    answer:
      "No. This page surfaces evidence and advice for human review. ZoikoVertex is separate and any action requires its own permission and a human gate.",
  },
];

/** Section 14 — FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">
                Questions, answered plainly
              </span>
            </p>
            <SplitText
              as="h2"
              text="Local presence, in eight answers"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#07282C] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ecd-faq-${idx}`;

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
                      src="/images/explore-commerce-demand/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      className={`h-[22px] w-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="px-1 pb-5 pr-8">
                      <p className="max-w-[790px] text-[15px] leading-[24px] text-[#4A5F62]">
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
