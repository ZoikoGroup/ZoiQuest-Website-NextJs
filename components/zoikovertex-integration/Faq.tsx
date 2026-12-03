"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Are ZoiQuest and ZoikoVertex the same product?",
    answer:
      "No. ZoiQuest is discovery intelligence; ZoikoVertex is marketing execution. They're separate products with separate subscriptions, entitlements and data rights, and each is useful entirely on its own. They connect only when you explicitly choose to connect them.",
  },
  {
    question: "Does connecting them share my data automatically?",
    answer:
      "No. Nothing flows between the products until you grant it, and even then a handoff carries only the topic, source context and scope of the grant. Raw tenant data, credentials and standing access never cross over.",
  },
  {
    question: "Is execution automated or one-click?",
    answer:
      "No. A reviewed decision in ZoiQuest passes through an explicit grant, a separate ZoikoVertex entitlement and workspace authorization, and a human approves before anything runs. There is no one-click automation of real-world actions.",
  },
  {
    question: "Can I undo a connection?",
    answer:
      "Yes. Grants are scoped and revocable, and revoking one stops future handoffs cleanly. Intelligence work in ZoiQuest can also be re-run or undone — coupling is a choice you keep making, not a door that locks behind you.",
  },
  {
    question: "Is this a bundle with unified billing?",
    answer:
      "No bundle is assumed. ZoiQuest and ZoikoVertex are bought independently under distinct contracts, there's no cross-billing by default, and integration entitlement is its own explicitly enabled line — confirmed with sales rather than priced here.",
  },
];

/** Section 12 — ZoikoVertex integration FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="ZoikoVertex integration FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `zvi-faq-${idx}`;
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
