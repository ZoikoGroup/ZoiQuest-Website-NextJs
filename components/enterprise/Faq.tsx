"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "How does ZoiQuest handle multiple brands and markets?",
    answer:
      "Brand, market, language and surface are held as distinct, disclosed dimensions, with shared versioned definitions so figures are comparable across entities. Nothing is flattened into a single number, and comparability gates flag what can't be compared.",
  },
  {
    question: "What are the differences between organization, tenant, workspace and brand?",
    answer:
      "The organization is your company as a whole — the top-level account. A tenant is an isolated data boundary within it. A workspace is a working area for a team, with its own roles. A brand is a property you measure and compare. They nest and relate, but we keep them distinct.",
  },
  {
    question: "Do you support SSO, SAML and data residency?",
    answer:
      "SSO and SAML, SCIM provisioning and specific residency regions are described as intended design. Availability depends on confirmed release, so we confirm what's supported for your organization with documentation rather than implying it's live.",
  },
  {
    question: "Can you share security certifications and a DPA?",
    answer:
      "Security documentation and data-processing terms are shared during evaluation under the right agreements and reviewed with your legal team. We don't show certification badges without real evidence behind them.",
  },
  {
    question: "Is ZoiQuest dependent on ZoikoVertex?",
    answer:
      "No. ZoiQuest is a standalone product that is useful even if you never integrate another product. Any connection to ZoikoVertex is a separate, explicitly authorized choice with distinct subscriptions and data boundaries.",
  },
];

/** Section 14 — Enterprise FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="Enterprise FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ent-faq-${idx}`;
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
