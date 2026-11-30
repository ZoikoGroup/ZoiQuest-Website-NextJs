"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is international SEO?",
    answer:
      "International SEO is the practice of making site content and technical signals understandable for audiences using different languages and regions. The right approach depends on the site, approved localized pages and user needs.",
  },
  {
    question: "What is local SEO?",
    answer:
      "Local SEO is about how a business appears in searches tied to a place — local packs, map results and location-sensitive web results. Those results depend on the searcher's location, query, device and source, so they are read as scoped observations.",
  },
  {
    question: "Are country, language and locale the same?",
    answer:
      "No. Country (or territory) is where a search is observed; language is the language of the query and answer; locale is how an interface or page is presented. ZoiQuest keeps them as separate dimensions, and choosing one never silently changes another.",
  },
  {
    question: "Does a translated page automatically rank in another country?",
    answer:
      "No. Translation is only the beginning. A page also needs localized intent and examples, a live and correctly coded URL, consistent canonical and hreflang signals, and indexability — and even then visibility isn't guaranteed.",
  },
  {
    question: "What is hreflang?",
    answer:
      "hreflang is a technical annotation that tells search engines which language and region each alternate version of a page is for. Alternates should be live, correctly coded and mutually referenced, with an approved x-default fallback where valid.",
  },
  {
    question: "Does ZoiQuest manage business profiles?",
    answer:
      "No. ZoiQuest observes local results and keeps official, verifiable listing details apart from observed ones. It does not claim business-profile editing or integration.",
  },
  {
    question: "Is local search data available in every city?",
    answer:
      "No. Supported markets, territories and sources are disclosed per release. Where coverage is unknown, a market or surface is labeled unsupported rather than estimated.",
  },
  {
    question: "Can international SEO work automatically publish through ZoikoVertex?",
    answer:
      "No. ZoiQuest never publishes to a CMS on its own. ZoikoVertex is a separate Zoiko product; any handoff is optional, uses explicit consent and separate entitlements, and every next step is human-approved.",
  },
  {
    question: "Can rankings or AI mentions be guaranteed?",
    answer:
      "No. ZoiQuest shows scoped, sourced observations and helps teams prioritize with context. It doesn't guarantee rankings, traffic or AI mentions in any market.",
  },
];

/** Section 15 — Frequently asked */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="Frequently asked" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ils-faq-${idx}`;
              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#0C2E30]">{item.question}</span>
                    <ChevronDownIcon
                      className={`size-5 shrink-0 text-[#466B6F] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="max-w-[766px] px-1 pb-6">
                      <p className="text-base leading-[25.6px] text-[#51696B]">{item.answer}</p>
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
