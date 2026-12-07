"use client";

import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does a technical SEO audit check?",
    answer:
      "It walks the discovery chain — crawl access, fetch response, indexing signals, indexed status, rich-result eligibility and ranking — to locate where a page is held back, organized by failure class with evidence, affected scope and confidence. The goal is to triage what to investigate first, not to hand you a vanity score.",
  },
  {
    question: "If a page is crawlable, is it indexed?",
    answer:
      "Not necessarily. Crawlable means a request could reach the page; indexed means a search engine chose to keep it. Indexing is the engine's decision, so an audit reports the signals that allow or prevent it — and only reports an index state when the engine itself reports one.",
  },
  {
    question: "Is a status you report the same as Google's decision?",
    answer:
      "No. An HTTP status or a declared canonical observed by ZoiQuest is evidence about your page, not Google's chosen canonical or index decision. We label each finding as observed, rule-inferred or an engine verdict so the two are never confused.",
  },
  {
    question: "Does this run a live crawl of my site?",
    answer:
      "No. Visiting this page fetches nothing, and every finding shown here is a synthetic illustration. An audit only runs against a scope you have authorized, and a demo is an evaluation conversation, not a live crawler.",
  },
  {
    question: "Will fixing these issues improve my rankings?",
    answer:
      "We can't promise that. Removing a crawl block or an indexing conflict can let a page be discovered, but ranking depends on many factors outside any audit. What we can offer is a verifiable fix: comparable evidence that the issue you targeted is resolved.",
  },
];

/** Section 20 — Audit technical SEO FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Questions, answered plainly</Eyebrow>
            <SplitText as="h2" text="Audit technical SEO — FAQ" className={H2_FIT} />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ats-faq-${idx}`;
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
                    <div id={panelId} className="max-w-[766px] px-1 pb-6">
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
