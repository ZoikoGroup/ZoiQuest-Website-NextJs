"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Does this page run a live keyword scan?",
    answer:
      "No. This public page explains the research method, evidence rules and specimen classifications without crawling your site or running live keyword queries.",
  },
  {
    question: "Why does a result sometimes say “unknown”?",
    answer:
      "Because coverage, source access or sample size is incomplete. ZoiQuest marks incomplete observations as unknown rather than showing a zero.",
  },
  {
    question: "Is an estimated volume the same as observed demand?",
    answer:
      "No. Estimated volume is modeled by a provider with a published method, whereas observed data comes directly from a dated sample with its source family.",
  },
  {
    question: "Does reading this page connect my site or data?",
    answer:
      "No. Public pages show no customer site, inventory or secret keys. Private ZoiQuest research happens separately under explicit access and consent.",
  },
  {
    question: "Does a keyword gap guarantee more traffic?",
    answer:
      "No. A keyword gap is a provisional reason to review intent fit and coverage, never proof of demand or guaranteed search traffic.",
  },
  {
    question: "Will it tell me to publish a new page?",
    answer:
      "Only as advice for an accountable reviewer after checking existing canonical pages. Valid outcomes also include improving, consolidating, monitoring, deferring or concluding there is no gap.",
  },
  {
    question: "Is ZoikoVertex required?",
    answer:
      "No. ZoikoVertex is optional and separate, requiring its own grant, policy and approval before any execution happens.",
  },
  {
    question: "Can I compare two countries directly?",
    answer:
      "Only when task cohort, locale, time period, device, source eligibility and sample method match. Country and language are separate context and never folded into a phrase.",
  },
];

/** Section 14 — FAQ (Asked and answered) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(-1);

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
              text="Asked and answered"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#07282C] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ikg-faq-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#07282C]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/identify-keyword-gaps/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className={`size-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="px-1 pb-5 pr-8">
                      <p className="max-w-[790px] text-[15px] leading-6 text-[#4A5F62]">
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
