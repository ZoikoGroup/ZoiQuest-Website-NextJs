"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/zoikovertex-integration/icons/";

const FAQ_ITEMS = [
  {
    question: "Are ZoiQuest and ZoikoVertex the same service?",
    answer:
      "No. ZoiQuest is discovery intelligence. ZoikoVertex is a separately governed product for carrying out reviewed actions.",
  },
  {
    question: "Can I connect them today?",
    answer:
      "Where ZoikoVertex is released, connecting the two requires separate customer contracts, explicit workspace authorization, scoped destination grants and human approval rules on each side.",
  },
  {
    question: "Do they share my login or subscription?",
    answer:
      "No. ZoiQuest and ZoikoVertex maintain separate accounts, commercial agreements, permissions and security boundaries. Access to one never grants access to the other.",
  },
  {
    question: "Does a ZoiQuest suggestion trigger an action?",
    answer:
      "Never on its own. Model outputs and ZoiQuest suggestions are treated as untrusted proposals until ZoikoVertex verifies all five permissions and a person approves the exact revision.",
  },
  {
    question: "Can an agency act for every client?",
    answer:
      "No. Grants are scoped client by client, brand by brand and market by market, each with its own expiry date. Access granted by Client A never permits action for Client B.",
  },
  {
    question: "Can every change be undone?",
    answer:
      "Not guaranteed. Whether a change can be rolled back depends on the destination and action itself, which is why human review and independent reconciliation records are required.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full border-t border-[#EDF3F3] bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[860px]">
          <div className="text-center">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Integration questions
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Frequently asked" />
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#D4E2E2] border-b border-[#D4E2E2]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delay={idx * 45}>
                  <div>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-left"
                    >
                      <h3 className="text-[17px] font-bold leading-[1.35] text-[#0C2E30]">
                        {item.question}
                      </h3>
                      <Image
                        src={`${ICON}faq-chevron.svg`}
                        alt=""
                        width={20}
                        height={20}
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-0" : "rotate-180"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6">
                        <p className="text-[15px] leading-[1.65] text-[#4C6669]">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
