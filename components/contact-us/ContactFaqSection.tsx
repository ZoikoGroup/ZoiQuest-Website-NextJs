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

const CONTACT_FAQ_ITEMS = [
  {
    question: "How do I reach ZoiQuest?",
    answer:
      "Choose the topic that fits your message above. Each topic shows its route once the owning team has confirmed it.",
  },
  {
    question: "Can I report a vulnerability here?",
    answer:
      "No. Security vulnerabilities go only through our dedicated responsible-disclosure channel so details stay confidential until fixed.",
  },
  {
    question: "When will I get a reply?",
    answer:
      "Response times depend on the topic and queue; each team publishes its expected turnaround once confirmed.",
  },
  {
    question: "What should I include in my message?",
    answer:
      "Include your name, work email, relevant context, and a concise summary of what you need\u2014never passwords, API keys, or sensitive personal data.",
  },
  {
    question: "Can I withdraw my message or ask you to delete it?",
    answer:
      "Yes. You can request deletion or handle data inquiries under our privacy notice and retention terms.",
  },
  {
    question: "Is ZoikoVertex contacted here too?",
    answer:
      "No. Keep messages focused on the ZoiQuest topic selected above so they route to the right team without delay.",
  },
] as const;

export default function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="contact-faq"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Contact questions
            </p>

            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
              Frequently asked
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
            {CONTACT_FAQ_ITEMS.map(({ question, answer }, index) => {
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
