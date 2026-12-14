"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does ZoiQuest give a CMO or growth leader?",
    answer: (
      <>
        A connected, evidence-led view of how discovery is changing across
        search and AI answers — with
        <br className="hidden md:inline" /> source transparency, confidence and
        limits — so you can prioritize where to investigate and make
        <br className="hidden md:inline" /> decisions your team and board can
        evaluate. It&apos;s designed to shorten time-to-understanding without
        <br className="hidden md:inline" /> hiding uncertainty.
      </>
    ),
  },
  {
    question: "Does it show ROI or attribution?",
    answer:
      "No. Estimated demand, AI mentions and competitive trends are decision inputs, not audited financial returns. Causality and incrementality are validated separately rather than presenting signals as cost-justified ROI.",
  },
  {
    question: "Can I get something I can share with the board?",
    answer:
      "Yes. ZoiQuest provides credible, shareable write-ups that carry their own source, observation period and limits — explaining what changed and why in plain language, without exposing tenant data or unpublished reports.",
  },
  {
    question: 'Is "CMOs & Growth Leaders" a plan or role?',
    answer:
      "It describes the leadership audience and executive workflow, not a separate plan or pricing tier. It brings search visibility, AI answers, market demand, competitive context, content opportunities and confidence labels together in one view.",
  },
  {
    question: "Will following ZoiQuest guarantee growth?",
    answer:
      "No. ZoiQuest does not promise revenue outcomes or guaranteed AI placement. It connects the observable evidence, keeps uncertainty visible, and helps your team decide where to investigate and act with clarity.",
  },
];

/** Section 13 — Questions, answered plainly (For growth leaders — FAQ) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Questions, answered plainly"
          title="For growth leaders — FAQ"
          titleClassName={H2}
          center
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `cmo-faq-${idx}`;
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
                    <Image
                      src="/images/cmos-growth-leaders/icons/faq-chevron.svg"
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
                    <div id={panelId} className="max-w-[766.08px] px-1 pb-[22px]">
                      <p className="text-base leading-[25.6px] text-[#51696B]">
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
