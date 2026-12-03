"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does “coordination” mean here?",
    answer:
      "It means seeing organic search, AI answers, free listings and paid placements side by side and aligning them where they're about the same topic, cohort or intent — so you can decide where each channel earns its place. It does not mean adding their metrics into one total.",
  },
  {
    question: "Can you give me one combined visibility or conversion number?",
    answer:
      "No. Rankings, mentions, listing presence and paid impressions are different units from different sources, so summing them produces a figure that means nothing. We show each channel in its own unit and align them on shared topics instead.",
  },
  {
    question: "Do you connect my ad accounts or manage spend?",
    answer:
      "Not on this page. Paid signals are only shown where access has been explicitly permissioned, and ZoiQuest never places bids, changes budgets or automates spend. Decisions about where to invest stay with a person.",
  },
  {
    question: "Isn't attribution the same as proving impact?",
    answer:
      "No. Attribution assigns credit for a conversion using a model; it doesn't prove a channel caused the outcome. Incrementality needs a real test. We disclose which attribution model applies and never invent ROI, ROAS or doubled conversions.",
  },
  {
    question: "How do you avoid misleading comparisons?",
    answer:
      "Two channel figures are only placed together once their units, territory, period, denominator, quality status and attribution model are disclosed. Where they aren't comparable like-for-like, we say so rather than putting them on the same chart.",
  },
];

/** Section 13 — Organic + paid coordination FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="Organic + paid coordination FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `opc-faq-${idx}`;
              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#0C2E30]">{item.question}</span>
                    <ChevronDownIcon
                      className={`size-5 shrink-0 text-[#466B6F] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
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
