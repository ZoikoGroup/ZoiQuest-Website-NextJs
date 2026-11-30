"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is a report in ZoiQuest?",
    answer:
      "A scoped evidence product — with a definition, data scope, observation period, source rights, caveats and a method version. It's built to be understood and defended, not a dashboard of unexplained numbers.",
  },
  {
    question: "What's the difference between a recommendation and a decision?",
    answer:
      "A recommendation is a reviewed suggestion backed by evidence. A decision is a human choice, recorded with who made it, when, on which evidence and why. ZoiQuest keeps the two distinct so accountability is never blurred.",
  },
  {
    question: "Does ZoiQuest take actions on my behalf?",
    answer:
      "No. ZoiQuest produces reports and records decisions. Carrying an approved action out happens in ZoikoVertex, under a separate, explicit authorization — nothing material is executed automatically.",
  },
  {
    question: "Is there an audit trail?",
    answer:
      "Yes. The decision register captures who decided what, when, on which evidence and why, and links each decision to its evidence. Decisions made in ZoiQuest are reversible by design.",
  },
  {
    question: "Are reports reproducible?",
    answer:
      "Yes. Reports pin a versioned dataset, metric definitions and a snapshot time, with traceable lineage — so the same inputs give the same report. When inputs differ, results are flagged as not comparable.",
  },
];

/** Section 13 — Reports & governed workflows FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Questions, answered plainly"
          title="Reports & governed workflows FAQ"
          center
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `rgw-faq-${idx}`;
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
