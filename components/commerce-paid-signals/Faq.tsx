"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What are commerce & paid signals?",
    answer:
      "They're observations of where products and offers are encountered — across unpaid search, free product listings, sponsored placements and AI product answers. The page explains how to read them; it isn't a live ad tool or dashboard.",
  },
  {
    question: "Can you show my competitors' ad spend or CPC?",
    answer:
      "No. Public observation can show that a sponsored placement appeared — not what it cost, what was budgeted or what it reached. Cost, CPC, budget and spend are account-scoped and only available with authorized access to your own accounts.",
  },
  {
    question: "Do you merge paid and organic into one ranking?",
    answer:
      "No. Unpaid search, free listings, paid placements and AI product answers are distinct surfaces with distinct evidence. We never blend them into one rank, funnel, score or causal contribution.",
  },
  {
    question: "Does appearing — or being clicked — prove sales?",
    answer:
      "No. Visibility and clicks are not proof of a sale, incremental return or campaign uplift. Business outcomes need authorized first-party evidence and an approved attribution model.",
  },
  {
    question: "Is this an ad platform or bid manager?",
    answer:
      "No. ZoiQuest observes commerce discovery signals. Running ads, changing bids or publishing is a separate, governed step in ZoikoVertex that requires its own authorization — nothing happens automatically.",
  },
];

/** Section 15 — Commerce & paid signals FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Questions, answered plainly"
          title="Commerce & paid signals FAQ"
          center
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `cps-faq-${idx}`;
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
