"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is observed, and what is inferred?",
    answer:
      "Observed evidence is a recorded signal from an eligible source under a stated method. Inferred evidence comes from a model or classification, and is labelled as such with its version and limits.",
  },
  {
    question: "When does the data update?",
    answer:
      "Update schedules vary by source family and collection agreement. Every figure carries a collection date and timezone so freshness is explicit.",
  },
  {
    question: "What is AI inference, and how is it marked?",
    answer:
      "AI or model inference derives a classification or estimate from collected inputs. It is marked separately from observed evidence with model version and qualitative uncertainty.",
  },
  {
    question: "Why do two numbers disagree?",
    answer:
      "Different source families, markets, time windows, devices or counting denominators measure different things and are not forced into one combined figure.",
  },
  {
    question: "Does “no citation observed” mean never cited?",
    answer:
      "No. It indicates a measured zero within the tested prompts of a documented sample, not a guarantee across every prompt or time.",
  },
  {
    question: "Is publicly reachable data free to reuse?",
    answer:
      "No. Publicly reachable never means licensed for bulk extraction. Collection rights, context and redistribution rules must still be verified.",
  },
  {
    question: "Can I see a customer’s actual evidence here?",
    answer:
      "No. Customer-connected data is strictly separated by consent, retention and contract boundaries. Public pages use synthetic specimen examples only.",
  },
];

/** Section 14 — FAQ (Asked and answered) */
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
              const panelId = `dm-faq-${idx}`;

              return (
                <div
                  key={item.question}
                  className="rounded-[20px] border border-[#DCE8E8] bg-white px-[27px] py-[22px]"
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
                      src="/images/data-methodology/icons/faq-chevron.svg"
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
                    <div id={panelId} className="pt-3 pr-8">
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
