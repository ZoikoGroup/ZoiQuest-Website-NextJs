"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { ChevronDownIcon } from "./icons";
import { CONTAINER, CenteredIntro, Lines } from "./ui";

const FAQS = [
  {
    question: "How long does SEO take to work?",
    answer: (
      <Lines
        lines={[
          "It varies widely. New pages can take days to weeks to be discovered and indexed, and improvements often show over months.",
          "Anyone promising a fixed timeline is guessing.",
        ]}
      />
    ),
  },
  {
    question: "Do I need to pay for SEO?",
    answer:
      "No. Unpaid results can't be bought, and the basics on this page are things you can do yourself. Paying a specialist buys time and expertise, not a guaranteed position.",
  },
  {
    question: "Is SEO the same for every search engine?",
    answer:
      "The foundations are shared: pages that can be crawled, content that's genuinely useful and a clear structure. The details differ. Google's documentation describes Google, so check each engine's own guidance where it matters.",
  },
  {
    question: "Does ZoiQuest scan my site on this page?",
    answer:
      "No. This page is a guide. The self-check list is a reminder you tick off yourself, and nothing you tick is saved or sent anywhere.",
  },
  {
    question: "What’s the difference between SEO, AEO and GEO?",
    answer:
      "SEO is about appearing in unpaid search results. AEO (answer engine optimization) is about being the source an answer engine quotes. GEO (generative engine optimization) is about visibility in AI-generated answers. All three build on the same basics covered here.",
  },
  {
    question: "Can I get my page to the top of results?",
    answer:
      "No one can promise that. Rankings depend on the search, the person searching and the other pages competing, and they change over time. You can make a page more useful and easier to understand, which improves its chances.",
  },
];

/** Section — SEO QUESTIONS (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro eyebrow="SEO questions" title="Frequently asked" />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `seo-faq-${idx}`;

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
