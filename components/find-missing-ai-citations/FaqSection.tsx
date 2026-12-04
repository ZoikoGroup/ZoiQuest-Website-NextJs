"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is a "missing AI citation"?',
    answer:
      "It's an eligible sampled AI answer where your brand or content is mentioned in the text but isn't the attributed source — a citation gap. It marks an opportunity to investigate whether you could earn the reference, not a finished judgment.",
  },
  {
    question: "If I'm not cited in a sample, am I excluded everywhere?",
    answer:
      "No. A sampled gap is not global absence. AI responses shift across prompts, markets, surfaces, and time, so an unobserved citation in one sample only gives you a specific lead to inspect alongside its disclosed coverage.",
  },
  {
    question: "Can you guarantee I'll get cited if I close the gap?",
    answer:
      "No. Citations are earned through clearer evidence, stronger attribution, and relevant coverage — not guaranteed or forced. Improving your source gives you a better chance of being referenced when an answer is generated, subject to human review.",
  },
  {
    question: "Does a citation drive traffic?",
    answer:
      "Not automatically. A citation attributes the source behind an answer, but whether users click through depends on the question, how the answer is presented, and what they need next — so treat citations as evidence and visibility rather than a guaranteed traffic promise.",
  },
  {
    question: "Do you scan every AI model live?",
    answer:
      "No. Observations come from defined, rights-qualified samples on specific answer surfaces rather than a continuous live census of every AI model everywhere, with surface, market, and period explicitly recorded on each observation.",
  },
];

function ChevronUpIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 15 6-6 6 6" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Section — Questions, answered plainly (Find missing AI citations — FAQ) */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[112px]">
        <div className="text-center">
          <p className="text-[11px] font-medium tracking-[0.02em] text-[#179C8B]">
            / Questions, answered plainly
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-[42px] lg:text-[46px] lg:leading-[52px]">
            Find missing AI citations &mdash; FAQ
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-[780px] divide-y divide-[#EAF0F0] border-b border-[#EAF0F0]">
          {FAQ_ITEMS.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={question} className="py-5">
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="text-[14px] font-semibold leading-6 text-[#07282C] sm:text-[15px]">
                    {question}
                  </span>
                  {isOpen ? (
                    <ChevronUpIcon className="size-4 shrink-0 text-[#5C7073]" />
                  ) : (
                    <ChevronDownIcon className="size-4 shrink-0 text-[#5C7073]" />
                  )}
                </button>

                {isOpen && (
                  <p className="mt-3 max-w-[700px] text-[13px] leading-[21px] text-[#687C7E] sm:text-sm">
                    {answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
