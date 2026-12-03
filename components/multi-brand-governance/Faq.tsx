"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What problem does multi-brand governance solve?",
    answer:
      "It's the challenge of understanding discovery across many brands without losing the boundaries that make each one meaningful. ZoiQuest is designed to give a defensible group view while keeping brand, domain, market and language in their own context.",
  },
  {
    question: "Can we roll brands up into one number?",
    answer:
      "You can roll brands up into a portfolio view, but it carries its scope rather than hiding it: what's included, what isn't, and where methods differ. Where brands can't be compared like-for-like, the view says so instead of producing a false average.",
  },
  {
    question: "What happens after a rebrand or acquisition?",
    answer:
      "Identity is reconciled with time-bounded provenance. Aliases are mapped with the dates they applied, pre- and post-rebrand history stays distinct, and acquired brands are reconciled deliberately rather than silently merged into existing history.",
  },
  {
    question: "Does multi-brand mean we can see other customers' data?",
    answer:
      "No. Multi-brand refers to the brands and entities within your own organization. Client isolation is designed in, so a group view never means cross-customer access.",
  },
  {
    question: "Are the governance controls shown here live?",
    answer:
      "The controls on this page describe a conceptual governance model. Availability depends on confirmed release, so we confirm what's supported for your organization with product documentation rather than implying it's live.",
  },
];

/** Section 13 — Multi-brand governance FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="Multi-brand governance FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `mbg-faq-${idx}`;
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
