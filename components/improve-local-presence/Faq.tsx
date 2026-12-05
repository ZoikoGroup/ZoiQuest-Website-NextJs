"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does “local presence” mean here?",
    answer: (
      <>
        A business’s discoverable, accurate information across eligible local
        discovery
        <br className="hidden md:inline" /> surfaces. It is not a single score
        or a guaranteed ranking.
      </>
    ),
  },
  {
    question: "Can ZoiQuest control where I appear on a map?",
    answer:
      "No. Map placements depend on the search provider’s own rules, relevance, distance from the searcher and prominence. We help explain eligible observations and consistency without claiming control.",
  },
  {
    question: "Does a service area mean I rank in every city?",
    answer:
      "No. Declaring a service area describes where a business travels to serve customers; it does not grant placement across every town or city inside that boundary.",
  },
  {
    question: "Can ZoiQuest edit my business profile for me?",
    answer:
      "No changes are published automatically from this page. Proposals must be reviewed and authorized separately by the confirmed business owner.",
  },
  {
    question: "What does “no eligible observation” mean?",
    answer:
      "It means either the data is unavailable, withheld for rights or privacy, delayed, or not sampled for that market and surface — never a measured zero.",
  },
  {
    question: "Do you show my private address or contact details?",
    answer:
      "No. Private residential addresses, unapproved contact details and owner-only records are never published or mixed into public specimens.",
  },
  {
    question: "Is a map result the same as a normal search ranking?",
    answer:
      "No. Map placements, business profile records and local organic web results are different surfaces with separate signals and methods.",
  },
];

/** Section 14 — FAQ (Local presence, in eight answers) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[14.8px] text-center">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">
                Questions, answered plainly
              </span>
            </p>
            <SplitText
              as="h2"
              text="Local presence, in eight answers"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#07282C] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ilp-faq-${idx}`;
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
                      src="/images/improve-local-presence/icons/faq-chevron.svg"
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
                    <div id={panelId} className="max-w-[790px] px-1 pb-[22px]">
                      <p className="text-[15px] leading-6 text-[#4A5F62]">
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
