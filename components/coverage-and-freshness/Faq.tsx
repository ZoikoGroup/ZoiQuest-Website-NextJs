"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "Does ZoiQuest cover every country and language?",
    answer: (
      <>
        No coverage is promised here. Coverage varies by market, language,
        source and period, and only{" "}
        <br className="hidden lg:inline" />
        signed, rights-cleared records are listed.
      </>
    ),
  },
  {
    question: "What does a missing listing mean?",
    answer:
      "It means no current, rights-cleared public coverage record is published for that combination. It does not imply that market or search activity is zero.",
  },
  {
    question: "Is the website language the same as data coverage?",
    answer:
      "No. The interface language you read this site in is separate from the country, locale and observed query language recorded in the directory.",
  },
  {
    question: "What do “preliminary” and “stale” mean?",
    answer:
      "Preliminary refers to recent observations that may still change as collection finishes or backfills run. Stale means a record passed its freshness threshold or the source is paused.",
  },
  {
    question: "How are last observed, received and reviewed different?",
    answer:
      "Observed is when the signal was seen at its source, received is when it arrived with us, and reviewed is when a human approved the record for public release.",
  },
  {
    question: "Can I rank markets against each other?",
    answer:
      "Only when both markets share the same method, matching period, and covered, current records. When scopes differ, comparisons are withheld and the mismatch is explained.",
  },
  {
    question: "Does this page show my own data?",
    answer:
      "No. This page shows structural specimens only. Private customer evidence remains separated behind consent, retention and approval boundaries.",
  },
];

/** Section 15 — FAQ (Asked and answered) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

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
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col gap-3 lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `cf-faq-${idx}`;

              return (
                <div
                  key={item.question}
                  className="rounded-[20px] border border-[#DCE8E8] bg-white px-[26px] py-[22px]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[19px] font-semibold leading-[24.23px] text-[#07282C]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/coverage-and-freshness/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className={`size-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="pt-3">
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
