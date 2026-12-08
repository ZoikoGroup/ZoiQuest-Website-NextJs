"use client";

import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does content prioritization mean?",
    answer:
      "Deciding which existing or new content work will best serve a documented audience need, weighing evidence quality, editorial value and the resources you actually have.",
  },
  {
    question: "How do I know whether to refresh or create?",
    answer:
      "Start with what you already own. Update a page that serves the need and can be made genuinely better, and consolidate pages that chase the same intent. Create something new only for a distinct need nothing owned answers.",
  },
  {
    question: "Is keyword volume enough to set priorities?",
    answer:
      "No. Estimated demand alone never proves relevance or impact, and high search volume doesn’t mean a good audience fit. It is weighed alongside the documented need, existing coverage and evidence quality.",
  },
  {
    question: "Can AI search visibility decide what I publish?",
    answer:
      "No. An AI mention isn’t evidence of guaranteed placement. Where it is rights-cleared and comparable it can inform a decision, but an editorial owner still makes the call.",
  },
  {
    question: "Does ZoiQuest automatically publish content?",
    answer:
      "No. This public page establishes no automatic publishing. An editorial owner approves every decision, and any publishing elsewhere needs separate, verified permissions.",
  },
  {
    question: "What if the data is missing or can’t be compared?",
    answer:
      "The decision is held rather than forced. The limitation is recorded, and the work waits for rights-qualified, comparable evidence instead of an invented priority.",
  },
];

/** Section 14 — Questions, answered plainly (FAQ) */
export default function Faq() {
  return <FaqSection title="Prioritize content — FAQ" items={FAQS} idPrefix="pc-faq" />;
}

/** Centred FAQ accordion; the first item starts open. */
export function FaqSection({
  title,
  items,
  idPrefix,
  tint = false,
}: {
  title: string;
  items: { question: string; answer: string }[];
  idPrefix: string;
  tint?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={`w-full ${tint ? "bg-[#F4F8F8]" : "bg-white"} py-20 lg:py-[114px]`}>
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Questions, answered plainly</Eyebrow>
            <SplitText as="h2" text={title} className={H2_FIT} />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-[70px]">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${idPrefix}-${idx}`;
              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <ArrowRightIcon
                      className={`size-5 shrink-0 text-[#466B6F] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="max-w-[760px] px-1 pb-6">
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
