"use client";

import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Does a request mean a person visited?",
    answer:
      "No. A request is one observed HTTP request. Requests, browser sessions, unique URLs and conversions are kept separate.",
  },
  {
    question: "Can every AI agent be monitored?",
    answer:
      "No. Only eligible patterns from approved, rights-cleared sources are included, and no total coverage is implied. Traffic that bypasses the observed layer, or falls outside mapped paths, is not in the analysis.",
  },
  {
    question: "Can a user-agent string prove who made a request?",
    answer:
      "No. A user-agent is a claim. A request is labelled a verified crawler only when a recorded verification method and a current mapping support it; otherwise it stays claimed or unknown.",
  },
  {
    question: "Are client logs or IP addresses shown publicly?",
    answer:
      "No. Public pages use rights-cleared synthetic specimens. Raw logs stay inside the owning tenant, and IP addresses and tokens are always hidden.",
  },
  {
    question: "What if data is late or missing?",
    answer:
      "The report says so. Missing coverage is shown as not collected, stale data freezes comparisons with its freshness shown, and gaps are never drawn as zero.",
  },
];

/** Section 18 — Questions about agent traffic */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Questions, answered plainly</Eyebrow>
            <SplitText as="h2" text="Questions about agent traffic" className={H2_FIT} />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `mat-faq-${idx}`;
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
                    <ChevronDownIcon
                      className={`size-5 shrink-0 text-[#466B6F] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="max-w-[660px] px-1 pb-6">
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
