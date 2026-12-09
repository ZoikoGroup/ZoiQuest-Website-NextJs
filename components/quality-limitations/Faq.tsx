"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does data quality mean here?",
    answer:
      "Whether a specific observation is usable for a stated purpose, given its source, method, scope, age and limitations. Any formal quality assessment would need to be verified before publication.",
  },
  {
    question: "Can a high score guarantee accuracy?",
    answer:
      "No. We do not publish a single composite percentage. Accuracy requires testing against a verified reference set, and each dimension is reported with its own boundaries.",
  },
  {
    question: "Are all countries and AI systems measured?",
    answer:
      "No. Coverage varies by market, language, source family and period. Any unsupported segment or language is explicitly reported as not assessed rather than omitted.",
  },
  {
    question: "Is a large record count the same as completeness?",
    answer:
      "No. Completeness is measured against an intended scope rather than raw volume. Large datasets can still carry sampling biases or uncovered strata.",
  },
  {
    question: "Can ZoiQuest identify the cause of a change?",
    answer:
      "Observations show what moved within a defined method and window, not automated proof of cause. Revisions and external events are marked alongside series rather than smoothed.",
  },
  {
    question: "How are quality issues corrected?",
    answer:
      "Suspected issues follow an intake, escalation, withdrawal and changelog workflow so affected periods and revisions remain documented.",
  },
];

/** Section 15 — Quality & limitations FAQ */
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
              text="Quality & limitations — FAQ"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ql-faq-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[18px] font-semibold leading-[28.8px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/quality-limitations/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className={`size-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="pb-5 pr-8">
                      <p className="max-w-[740px] text-[16px] leading-[25.6px] text-[#51696B]">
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
