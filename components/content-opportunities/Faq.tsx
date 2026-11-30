"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is a content opportunity in ZoiQuest?",
    answer:
      "It's an evidence-backed suggestion — to create, update, consolidate or answer — produced by connecting search intent, AI-answer context and your existing content. It's a hypothesis for a person to review, not a finished or published article.",
  },
  {
    question: "Does ZoiQuest write or publish the content for me?",
    answer:
      "No. ZoiQuest finds and prioritizes opportunities. Creating or publishing content is a separate, governed step in ZoikoVertex that requires its own explicit authorization — nothing is generated or published automatically.",
  },
  {
    question: "Will it just tell me to create more pages?",
    answer:
      "No. Creating new content is only one of four actions. Often the better move is to update a page that's dated or slipping, consolidate pages competing for the same intent, or answer a question your existing content misses.",
  },
  {
    question: "Is there a single content score?",
    answer:
      "No. Opportunities are ordered by the strength of their evidence and their relevance to your goals, with the reasoning visible. Signals are kept distinct and never blended into one opaque number.",
  },
  {
    question: "Does acting on an opportunity guarantee rankings or traffic?",
    answer:
      "No. An opportunity is a hypothesis backed by evidence, not a promise. We don't guarantee rankings, traffic, AI citations or any other outcome — a person decides what to act on.",
  },
];

/** Section 14 — Content opportunities FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader eyebrow="Questions, answered plainly" title="Content opportunities FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `co-faq-${idx}`;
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
