"use client";

import { useState } from "react";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`size-4 shrink-0 text-[#51696B] transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="m3.5 6 4.5 4.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SEO_AEO_FAQ_ITEMS = [
  {
    question: "Can ZoiQuest scan my site for me?",
    answer:
      "Not here. These checklists are for checking your own pages by hand. We don't show scan results we haven't actually produced.",
  },
  {
    question: "Why is there no overall score?",
    answer:
      "Each check stands on its own. Combining technical directives, editorial sourcing, and measurement definitions into a single percentage hides what actually needs attention.",
  },
  {
    question: "If everything passes, will I rank or get cited?",
    answer:
      "No. Passing a check confirms you verified a specific condition on your page. Search rankings and AI citations depend on external competition, query context, and provider systems we do not control.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. You can read every checklist, run the steps yourself, and print a blank worksheet without signing up or sharing your URLs.",
  },
  {
    question: "How do you decide what goes on the list?",
    answer:
      "Every item is grounded in official search engine or AI provider documentation, peer-reviewed before publication, and assigned a fixed ID, version, and explicit limit.",
  },
  {
    question:
      "What happens when Google or an AI provider changes its guidance?",
    answer:
      "Each item is linked to its underlying official source and goes back through review whenever that documentation changes, with version notes updated accordingly.",
  },
] as const;

/** Section 14 — FREQUENTLY ASKED (About the checklists) */
export default function SeoAeoFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="seo-aeo-faq"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / About the checklists
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
              Frequently asked
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
            {SEO_AEO_FAQ_ITEMS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] font-bold leading-[22px] text-[#07282C] sm:text-[16px]">
                      {question}
                    </span>
                    <ChevronIcon open={isOpen} />
                  </button>

                  {isOpen && (
                    <p className="mt-3 max-w-[700px] pr-6 text-[13px] leading-[20px] text-[#51696B] sm:text-[13.5px]">
                      {answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
