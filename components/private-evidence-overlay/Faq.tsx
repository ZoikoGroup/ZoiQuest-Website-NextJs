"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is a private evidence overlay?",
    answer:
      "It's a way to interpret information your organization is authorized to use alongside public discovery intelligence — keeping the two sources distinct, explaining their provenance, and checking permission before any combined view. This page describes the intended model, not a shipped feature.",
  },
  {
    question: "Does my private evidence get added to the public index?",
    answer:
      "No. An overlay sits on top for your own interpretation and is not meant to flow back into shared, rights-qualified intelligence. Your evidence stays in your tenant and is never reused as another customer's benchmark or comparison.",
  },
  {
    question: "If an observation is \"public,\" is it free for us to reuse?",
    answer:
      "Not automatically. A rights-qualified public observation isn't the same as public domain, so it may not be free to copy or redistribute. Access, data rights, entitlements and consent are separate decisions, each made on its own.",
  },
  {
    question: "Can one tenant see another tenant's data or results?",
    answer:
      "No — tenant isolation is a design goal, including derived results and aggregates that could reveal another tenant. Sharing is an explicit, separate permission decision, and isolation evidence can be provided under agreement.",
  },
  {
    question: "What happens when private and public signals disagree?",
    answer:
      "The mismatch is treated as a finding, not an error to hide. Contradictions are surfaced as explicit states, each side keeps its own source and collection period, and disagreeing signals are never silently averaged — so a person can judge the conflict.",
  },
];

/** Section 12 — Private evidence overlay FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="Private evidence overlay FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `peo-faq-${idx}`;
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
