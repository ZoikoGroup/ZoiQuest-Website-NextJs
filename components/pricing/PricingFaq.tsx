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

const PRICING_FAQ_ITEMS = [
  {
    question: "Why aren't prices shown?",
    answer:
      "Prices need a signed price book for each market, with currency, tax treatment, seller entity and terms. Until then, pricing details are shared through an approved inquiry.",
  },
  {
    question: "Is there a free plan or trial?",
    answer:
      "No free plan or trial is approved or offered on this page. Any future trial or evaluation terms would appear only once signed and published.",
  },
  {
    question: "Are Discover, Growth, Scale and Enterprise final?",
    answer:
      "No. These tiers are proposed packaging models for comparison only. Final capabilities, limits and commercial availability depend on a signed price book.",
  },
  {
    question: "Does my language setting change the price or currency?",
    answer:
      "No. Currency and pricing are never converted automatically from your browser language or location, and are only shown for approved markets.",
  },
  {
    question: "Can I cancel or change plans?",
    answer:
      "Public cancellation, renewal and upgrade terms are not published yet. For existing agreements, changes follow your contract and are managed in your signed-in account.",
  },
  {
    question: "Does a higher plan include security certifications or an SLA?",
    answer:
      "No. Plan names never imply security certifications, data guarantees or service-level agreements. Evidence and terms are maintained on their dedicated pages.",
  },
] as const;

/** Section 14 — FREQUENTLY ASKED (Pricing questions, answered plainly) */
export default function PricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="pricing-faq"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Pricing questions, answered plainly
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
              Frequently asked
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
            {PRICING_FAQ_ITEMS.map(({ question, answer }, index) => {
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
