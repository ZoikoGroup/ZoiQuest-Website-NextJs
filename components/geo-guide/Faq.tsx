"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { ChevronDownIcon } from "./icons";
import { CONTAINER, CenteredIntro } from "./ui";

const FAQS = [
  {
    question: "Is GEO replacing SEO?",
    answer:
      "No. Generative systems still rely on content that’s useful, accessible and findable. GEO builds on SEO; it doesn’t replace it.",
  },
  {
    question: "Can I guarantee my content appears in AI answers?",
    answer:
      "No. No one can guarantee inclusion, a citation or traffic. Each provider decides what it uses and shows, and answers change between runs. You can make your content easier to find, understand and check.",
  },
  {
    question: "Should I block AI crawlers?",
    answer:
      "It depends on your goals. Some providers run separate crawlers for search and for model training, so you can allow one and block another. Blocking a search crawler may keep you out of that provider’s answers. Check each provider’s current documentation before you decide.",
  },
  {
    question: "Are GEO studies reliable?",
    answer:
      "They’re useful, but read them carefully. Most use controlled prompts and specific models, and models change quickly. Treat any reported percentage as a result of that test setup, not a promise for your site.",
  },
  {
    question: "Does ZoiQuest track AI answers on this page?",
    answer:
      "No. This page is a guide. The checklist is a reminder you tick off yourself, and nothing you tick is saved or sent anywhere.",
  },
  {
    question: "What should I do first?",
    answer:
      "Start with the basics: make sure your key pages are public and crawlable, then add clear sources, dates and named authors to your most important claims. The eight checks above are a good starting list.",
  },
];

/** Section — GEO QUESTIONS (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro eyebrow="GEO questions" title="Frequently asked" />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `geo-faq-${idx}`;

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
