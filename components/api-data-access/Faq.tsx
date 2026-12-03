"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Does ZoiQuest have a public API today?",
    answer:
      "This page describes intended, authorized data workflows — not live endpoints. Specific APIs, SDKs, webhooks, formats, rate limits and availability are confirmed with release evidence during evaluation, not asserted on a marketing page.",
  },
  {
    question: "If I have a credential, can I read any data?",
    answer:
      "No. A credential is only one of several independent gates. Each request must also pass entitlement, source license, purpose restriction, tenant membership and object-level checks — and anything not explicitly allowed is denied.",
  },
  {
    question: "Can any dataset be exported or combined?",
    answer:
      "Not necessarily. Each provider dataset carries its own license, purpose, retention, location, onward-sharing and combination limits, so whether a given source can be exported or joined has a specific answer per source.",
  },
  {
    question: "Is export a way around the access rules?",
    answer:
      "No. An export passes the same license, purpose and object checks as viewing, and it's recorded as a governed, consequential action — there's no bypass of the per-request chain and no quiet bulk dump.",
  },
  {
    question: "How does data access relate to ZoikoVertex?",
    answer:
      "They're separate products with separate authorization. Access in one never grants access in the other by default; any cross-product handoff is described as intended design across an explicit, versioned boundary, and its availability depends on released documentation.",
  },
];

/** Section 13 — API & data access FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="API & data access FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ada-faq-${idx}`;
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
