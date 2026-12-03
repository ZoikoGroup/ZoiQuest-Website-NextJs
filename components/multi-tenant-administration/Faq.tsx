"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What's the difference between a tenant, a workspace and a brand?",
    answer:
      "A tenant is an isolated security and data boundary; a workspace is a collaboration scope within it, with its own roles; and a brand is an identity you measure. They're different dimensions, and no automatic one-to-one mapping between them is assumed — billing country and data residency are distinct again.",
  },
  {
    question: "Does switching tenants in the UI grant me access?",
    answer:
      "No. A tenant switch in the interface, or a tenant ID in a request, is never an access grant. Every protected resource is meant to require an independently verified, server-derived authorization decision, applied at object and export level.",
  },
  {
    question: "For agencies, can clients see each other's data?",
    answer:
      "No. Each client is authorized independently, and one client's authorization is never meant to expose another's data. Running many clients in one organization doesn't create shared-client exposure across workspaces, and isolation can be confirmed with evidence on request.",
  },
  {
    question: "Do you support SSO, SCIM and data residency?",
    answer:
      "Identity and residency capabilities depend on confirmed release and plan. Rather than implying they're live, we confirm what's supported for your organization with product and security documentation during evaluation.",
  },
  {
    question: "How does ZoiQuest relate to ZoikoVertex at the tenant level?",
    answer:
      "They're separate products with separate authorization. Access in one never grants access in the other by default; any cross-product handoff is described as intended design across an explicit, versioned boundary, and its availability depends on released documentation.",
  },
];

/** Section 13 — Multi-tenant administration FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="Multi-tenant administration FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `mta-faq-${idx}`;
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
