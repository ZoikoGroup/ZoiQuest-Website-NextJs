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

const FAQ_ITEMS = [
  {
    question: "Does my data stay in the EU (or my country)?",
    answer:
      "We make no EU-only, US-only or in-country claim unless every path is proven: storage, compute, backups, support access, telemetry and onward providers. Any commitment you have is set by your signed terms.",
  },
  {
    question: "Where is the list of subprocessors?",
    answer:
      "The verified supplier list isn't published yet, so supplier categories are shown first until each provider and role is verified and published.",
  },
  {
    question:
      "If data is stored in one region, can it be accessed from another?",
    answer:
      "Yes, a primary storage region doesn't rule out remote support access, compute, backups, telemetry or onward processing elsewhere; each dimension is evaluated separately.",
  },
  {
    question: "Are international transfers covered by standard clauses?",
    answer:
      "There is no blanket claim that all transfers are covered by standard clauses. International access and transfers are assessed for each specific flow under applicable law and verified safeguards.",
  },
  {
    question: "How much notice do I get before a new subprocessor is added?",
    answer:
      "Notice rules depend on your agreement and approved notice channel rather than a universal period; your contract sets how notices and objections are handled.",
  },
  {
    question: "Can I choose my data region?",
    answer:
      "Region selection depends on the service you've contracted, technical support, backend configuration and your signed terms, and only appears when those match.",
  },
] as const;

/** Section 13 — FREQUENTLY ASKED (Residency questions, answered plainly) */
export default function ResidencyFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="residency-faq"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Residency questions, answered plainly
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
              Frequently asked
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
            {FAQ_ITEMS.map(({ question, answer }, index) => {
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
