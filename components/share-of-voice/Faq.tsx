"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is Share of Voice?",
    answer:
      "A measure of relative presence within an explicitly defined set of eligible observations. The channel, denominator, cohort, territory and time window must be stated.",
  },
  {
    question: "Does Share of Voice mean market share?",
    answer:
      "No. Share of Voice describes relative visibility within a declared set of search results or eligible AI-answer observations — not total customer demand, sales volume, or market share.",
  },
  {
    question: "Is search Share of Voice the same as AI mention share?",
    answer:
      "No. Search visibility counts eligible search result appearances under a fixed query universe, while AI answer mentions track eligible generated answers containing a resolved brand or entity mention. Each has its own numerator, denominator, and limits.",
  },
  {
    question: "Is an AI citation the same as a brand mention?",
    answer:
      "No. An AI citation attributes a referenced source under a declared mapping, which does not automatically mean the brand was mentioned in the answer text — and a brand mention does not automatically include a citation.",
  },
  {
    question: "Should competitor share add up to 100%?",
    answer:
      "Not always. Several brands can appear in a single AI answer or search result page, so independently calculated mention shares can overlap and total more than 100%. A 100% total only applies under a declared, mutually exclusive aggregation method.",
  },
  {
    question: "Can an absent observation be shown as 0%?",
    answer:
      "Only when a complete eligible observation set was examined and confirmed to hold zero qualifying events (Observed zero). When rights, access, or sample coverage is insufficient, it is marked Not measurable (N/A) — never shown as zero.",
  },
  {
    question: "Can I compare Share of Voice across countries?",
    answer:
      "Only when the country, language, engine family, query universe, entity mapping, time window, and weighting match. Views from different countries or languages are rejected from direct comparison.",
  },
  {
    question: "Does a higher Share of Voice prove more traffic or revenue?",
    answer:
      "No. Relative visibility is not impressions, site traffic, or revenue, and a change in share can stem from cohort edits, sampling drift, weighting differences, or provider updates.",
  },
  {
    question: "How often is Share of Voice updated?",
    answer:
      "Freshness depends on the approved source family, collection cadence, and sampling interval stated in the observation contract. Every view displays its observed-through date and flags Stale data past its freshness window.",
  },
];

/** Section 13 — Questions, answered plainly (For developers & data teams — FAQ) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Questions, answered plainly"
          title="For developers & data teams — FAQ"
          titleClassName={H2}
          center
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col gap-3 lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `sov-faq-${idx}`;
              return (
                <div
                  key={item.question}
                  className="rounded-[20px] border border-[#DCE8E8] bg-white px-[26px] py-[22px]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[19px] font-semibold leading-7 text-[#07282C]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/share-of-voice/icons/faq-chevron.svg"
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
                    <div id={panelId} className="pt-3">
                      <p className="text-[15px] leading-6 text-[#4A5F62]">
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
