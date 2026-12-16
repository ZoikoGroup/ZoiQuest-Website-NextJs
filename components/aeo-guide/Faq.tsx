"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { ChevronDownIcon } from "./icons";
import { CONTAINER, CenteredIntro, Lines } from "./ui";

const FAQS = [
  {
    question: "Is AEO different from SEO?",
    answer: (
      <Lines
        lines={[
          "It builds on SEO. Answer engines still need to find and understand your pages. AEO adds a focus on clear, well-sourced",
          "answers people can check.",
        ]}
      />
    ),
  },
  {
    question: "Can I make sure an AI cites my page?",
    answer:
      "No. No one can guarantee a citation, and each provider decides what it shows. You can make your page easier to find, understand and check, which improves its chances.",
  },
  {
    question: "Do I need an llms.txt file?",
    answer:
      "Google says no special file is needed for its AI search features. Other providers publish their own guidance, so check their documentation before adding one.",
  },
  {
    question: "How do I know if AI answers mention my brand?",
    answer:
      "Ask the questions your customers ask, in the tools they use, and note the date and wording each time. Answers change between runs, so treat each check as a sample. Some providers also show up as referrers in your analytics.",
  },
  {
    question: "Does ZoiQuest monitor AI answers on this page?",
    answer:
      "No. This page is a guide. The self-check list is a reminder you tick off yourself, and nothing you tick is saved or sent anywhere.",
  },
  {
    question: "What’s GEO, then?",
    answer:
      "GEO (generative engine optimization) is another industry label, focused on visibility in AI-generated answers. It overlaps heavily with AEO, and our GEO guide covers it separately.",
  },
];

/** Section — AEO QUESTIONS (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro eyebrow="AEO questions" title="Frequently asked" />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `aeo-faq-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#D9E5E5]">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-7 text-left sm:py-[34px]"
                    >
                      <span className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                        {item.question}
                      </span>
                      <ChevronDownIcon
                        className={`size-5 shrink-0 text-[#0C2E30] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div id={panelId} className="pb-7">
                      <p className="text-[15px] leading-[25px] text-[#51696B]">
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
