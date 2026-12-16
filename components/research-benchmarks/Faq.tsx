"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/research-benchmarks/icons/";

const FAQ_ITEMS = [
  {
    question: "Why are there no studies yet?",
    answer:
      "Each study needs a pre-registered method, data we have rights to use and an independent review. None has completed that process yet.",
  },
  {
    question: "Can I download the data?",
    answer:
      "Once Stage 3 opens for published studies, licensed and de-identified files will be linked directly from each study page under stated reuse terms.",
  },
  {
    question: "Do you rank websites or brands?",
    answer:
      "No. These benchmarks examine visibility mechanics, citation incidence, index coverage and method variation without unexplained rankings or pay-to-rank scores.",
  },
  {
    question: "Can I trust a single number from a study?",
    answer:
      "Every number should be read alongside its sample, denominator, time window, uncertainty interval and stated limits printed on the same study page.",
  },
  {
    question: "Can I commission a custom benchmark?",
    answer:
      "Public research benchmarks follow an independent pre-registered agenda and cannot be commissioned. Dedicated custom studies are scoped separately from this public program.",
  },
  {
    question: "What happens if a study has an error?",
    answer:
      'The original record remains visible. Any correction adds a dated entry explaining what changed, why, and updates the study status to "Corrected" — or "Withdrawn" with a public notice if retracted.',
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[860px]">
          <div className="text-center">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / About our research
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Frequently asked" />
            </h2>
          </div>

          <div className="mt-12 divide-y divide-[#C9DADB] border-b border-[#C9DADB]">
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
