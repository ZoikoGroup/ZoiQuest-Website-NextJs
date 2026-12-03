"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does ZoiQuest do for an SEO or content team?",
    answer: (
      <>
        It connects keyword intent, search performance, technical findings and
        AI-answer context into one
        <br className="hidden md:inline" /> evidenced view, so you can
        understand intent, diagnose discoverability gaps, prioritize content and
        <br className="hidden md:inline" /> technical work, and communicate
        evidence-limited recommendations. It&apos;s a research-and-
        <br className="hidden md:inline" /> prioritization aid, not a console
        that writes or publishes.
      </>
    ),
  },
  {
    question: "Does it write or publish content?",
    answer:
      "No. ZoiQuest helps you decide what to write, update, merge or fix by assembling the evidence into a clear brief — an editor reviews and decides, and ZoiQuest does not write or auto-publish pages.",
  },
  {
    question: "Will it guarantee rankings or AI-answer inclusion?",
    answer:
      "No. SEO, AEO and GEO are disciplines, and outcomes with third-party search and AI systems are never guaranteed. Doing the work well improves your odds without invented markup or shortcuts.",
  },
  {
    question: "Does it show exact search volumes and AI citation counts?",
    answer:
      "No. There are no invented query volumes, share of voice or citation counts dressed up as demand — every piece of evidence carries its scope and limits.",
  },
  {
    question: "Can it tell whether a problem is technical or content?",
    answer:
      "Yes. It brings crawl, index and site-health findings together with keyword intent and search performance so your team can tell a site-health issue from a content gap and route each to the right person.",
  },
];

/** Section 14 — Questions, answered plainly (For SEO & content teams — FAQ) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Questions, answered plainly"
          title="For SEO & content teams — FAQ"
          titleClassName={H2}
          center
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `seo-faq-${idx}`;
              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/seo-content-teams/icons/faq-chevron.svg"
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
                    <div id={panelId} className="max-w-[766.1px] px-1 pb-[22px]">
                      <p className="text-base leading-[25.6px] text-[#51696B]">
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
