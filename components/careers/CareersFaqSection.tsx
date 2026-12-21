"use client";

import { useState } from "react";
import { CONTAINER } from "@/components/rank-tracking/ui";

function FaqChevronIcon({ open }: { open: boolean }) {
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

const CAREERS_FAQ_ITEMS = [
  {
    question: "Are any jobs open right now?",
    answer:
      "Not at the moment. We only list real, current vacancies, so please check this page again later.",
  },
  {
    question: "Can I send a general application?",
    answer:
      "No. We don\u2019t collect CVs for roles that aren\u2019t open, so there isn\u2019t a general application form.",
  },
  {
    question: "Is remote work available?",
    answer:
      "Work models are set per role\u2014office-based, hybrid, or remote\u2014depending on the team and local law.",
  },
  {
    question: "Can I ask for an adjustment during the process?",
    answer:
      "Yes. Adjustments are available at every stage, and asking for one never counts against you.",
  },
  {
    question: "How do I spot a recruitment scam?",
    answer:
      "Check that the role appears on this page, watch out for requests for fees or deposits, and beware of interviews conducted only over chat apps.",
  },
  {
    question: "How long do you keep my application?",
    answer:
      "We keep application data for a set retention period as described in our candidate privacy notice, then delete it.",
  },
] as const;

export default function CareersFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="careers-faq"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Careers questions
            </p>

            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
              Frequently asked
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
            {CAREERS_FAQ_ITEMS.map(({ question, answer }, index) => {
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
                    <FaqChevronIcon open={isOpen} />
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
