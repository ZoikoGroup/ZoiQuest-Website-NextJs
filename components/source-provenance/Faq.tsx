"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is source provenance?",
    answer:
      "The record of where a statement came from — the permitted source family, the time and scope of the observation, the processing applied, and how a public claim relates to that evidence.",
  },
  {
    question: "Is a cited URL the origin of the data?",
    answer:
      "No. A cited URL is an external reference seen in an observation, not automatically the acquisition origin or a legal permission to reuse underlying material.",
  },
  {
    question: "Does public access mean you can reuse the data?",
    answer:
      "No. Reachable in a browser is not a license for bulk collection, redistribution or derivatives. Each source carries an explicit rights basis reviewed before use.",
  },
  {
    question: "Does a metric mean it was observed or inferred?",
    answer:
      "Every statement declares its metric class — observation, derivation, assumption or inference — so model estimates are never presented as directly observed facts.",
  },
  {
    question: "Could private customer data appear in a public card?",
    answer:
      "No. Customer inputs remain isolated under object-level boundaries and only public-safe specimen fields ever appear on public pages.",
  },
  {
    question: "Are the suppliers and examples on this page real?",
    answer:
      "All lineage cards, timestamps and examples shown on this page are illustrative structural specimens without real customer or supplier records.",
  },
];

/** Section 17 — Source provenance FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">
                Questions, answered plainly
              </span>
            </p>
            <SplitText
              as="h2"
              text="Source provenance — FAQ"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `sp-faq-${idx}`;

              return (
                <div
                  key={item.question}
                  className="border-b border-[#DCE8E8]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[18px] font-semibold leading-[28.8px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/source-provenance/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className={`size-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="pb-5 pr-8">
                      <p className="max-w-[766px] text-[16px] leading-[25.6px] text-[#51696B]">
                        {item.answer}
                      </p>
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
