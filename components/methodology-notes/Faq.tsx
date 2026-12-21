"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/methodology-notes/icons/";

const FAQ_ITEMS = [
  {
    question: "How is this different from Data methodology?",
    answer:
      "Data methodology explains how the ZoiQuest product handles data. Method notes explain how each piece of published research was done.",
  },
  {
    question: "Can I get the raw data?",
    answer:
      "Where source licences and privacy rules allow, aggregated datasets or replication tables are linked from the corresponding study note. Third-party provider data that cannot be redistributed is documented with exact query parameters, dates and export settings.",
  },
  {
    question: "Are your studies reproducible?",
    answer:
      'Every method note records provenance, transformations and definitions in enough detail for independent verification. Nothing is labelled "reproducible" until someone has actually re-run it.',
  },
  {
    question: "Why don't all results have confidence intervals?",
    answer:
      "A range is included only where the sampling method supports a valid interval. For non-random convenience samples or filtered exports, the note explains why an interval would mislead.",
  },
  {
    question: "Which standards do you follow?",
    answer:
      "Every note follows our fixed ten-part structure and records lineage based on the W3C PROV-O provenance model alongside each data provider's official metric definitions.",
  },
  {
    question: "What if a method has an error?",
    answer:
      "Published versions are never edited in place. When an error or ambiguity is found, a new version is published with a dated change-log entry explaining what changed, why and whether results moved.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[960px]">
          <div className="text-center">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / About method notes
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Frequently asked" />
            </h2>
          </div>

          <div className="mt-12 flex flex-col gap-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <Reveal key={item.question} delay={idx * 45}>
                  <div className="rounded-[16px] border border-[#DCE6E6] bg-white">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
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
                      <div className="border-t border-[#EDF3F3] px-6 pb-5 pt-4">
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
