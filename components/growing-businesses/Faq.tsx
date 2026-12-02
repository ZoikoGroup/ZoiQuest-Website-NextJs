"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "We're small — where do we even start?",
    answer:
      "Start with one business question about your customers or your visibility. ZoiQuest is designed to show where the relevant signals come from and help you choose a single, realistic priority — rather than handing you a hundred metrics on day one.",
  },
  {
    question: "Is this a cheap plan or a free tier?",
    answer:
      "It's a practical way to adopt ZoiQuest without buying enterprise capacity you don't need yet. You start with focused capabilities for a small team and expand into Mid-Market or Enterprise workflows when your business requires them.",
  },
  {
    question: "Will you scan my site or guarantee rankings?",
    answer:
      "No. We don't run high-pressure instant site scans or promise #1 rankings and guaranteed AI mentions. Instead, we show the observable signals, explain what shapes them across search, local and AI surfaces, and keep limits and uncertainty visible.",
  },
  {
    question: "Do I need to be technical to use it?",
    answer:
      "No. Findings and terminology are explained in plain language right alongside the evidence, so owners and solo marketers can act confidently without learning technical jargon first.",
  },
  {
    question: "What happens when we grow?",
    answer:
      "The same methodology and evidence model scales with you as you add teammates, markets or brands — so there is no rip-and-replace as you move into broader team or enterprise capabilities.",
  },
];

/** Section 13 — Questions, answered plainly (Growing businesses FAQ) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Questions, answered plainly"
          title="Growing businesses FAQ"
          titleClassName={H2}
          center
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `gb-faq-${idx}`;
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
                      src="/images/growing-businesses/icons/faq-chevron.svg"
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
                    <div id={panelId} className="max-w-[766px] px-1 pb-[22px]">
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
