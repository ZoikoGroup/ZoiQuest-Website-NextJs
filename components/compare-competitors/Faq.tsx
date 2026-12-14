"use client";

import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "How do you decide who counts as a competitor?",
    answer:
      "You build a defensible peer set on purpose — brands competing for the same intent, within a fixed market, language and period — rather than comparing against whoever happens to rank. A cohort is an entity-resolved, scoped selection, not proof of actual rivalry.",
  },
  {
    question: "Can you give me one number that says who's winning?",
    answer:
      "No. A competitor can lead on search ranks and trail on AI citations or demand. Collapsing signal families into a single score hides exactly the differences worth acting on, so each signal stays its own measure, read in context.",
  },
  {
    question: "Are the competitor numbers you show real?",
    answer:
      "Nothing on this page is real competitor data — any figure shown here is a synthetic illustration. In the product, every figure is labelled as observed, estimated or forecast, with its source, sample date and denominator.",
  },
  {
    question: "Can any two competitors be compared directly?",
    answer:
      "Only when the basics match: the same source family, market, language, surface, period and metric definition. If any of these differs across peers, the view shows \"not comparable\" rather than a misleading gap.",
  },
  {
    question: "Does a higher signal mean we'll win?",
    answer:
      "No. A higher signal is not proof of cause or success, and no comparison guarantees an outcome. ZoiQuest surfaces decision-relevant differences and opportunity hypotheses to investigate — a person decides what they mean.",
  },
];

/** Section 14 — Compare competitors FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Questions, answered plainly</Eyebrow>
            <SplitText as="h2" text="Compare competitors — FAQ" className={H2_FIT} />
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
                    <span className="text-lg font-semibold leading-[28.8px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <ChevronDownIcon
                      className={`size-5 shrink-0 text-[#466B6F] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="max-w-[766px] px-1 pb-6">
                      <p className="text-base leading-[25.6px] text-[#51696B]">{item.answer}</p>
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
