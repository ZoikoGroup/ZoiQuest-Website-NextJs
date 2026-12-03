"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What is AI answer discoverability?",
    answer:
      "It's understanding whether and how your brand appears in AI-generated answers — as a mention, a citation, or not at all — and whether what's said is accurate, observed from samples with context and limits in view. It's a research approach, not a guarantee of placement.",
  },
  {
    question: "What's the difference between a mention and a citation?",
    answer:
      "A mention is your brand named in the answer text, identified by a documented method. A citation is an attributed source or reference the answer links to, where a surface exposes one. An answer can mention you without citing you, cite your content without naming you, or do neither — so we keep them distinct.",
  },
  {
    question: "Can you guarantee we'll be cited in AI answers?",
    answer:
      "No. Nobody outside a model provider can guarantee a mention or citation, and any vendor that promises one is a red flag. What you can do is improve the clarity, structure and sources of the evidence a model draws on — and observe, honestly, how answers change over time.",
  },
  {
    question: "Can you fix an AI answer that's wrong about us?",
    answer:
      "We can't edit or instruct a model. ZoiQuest is designed to surface misleading or ambiguous characterizations with evidence, route them for human review, and point to legitimate responses — such as correcting inaccuracies on the open web — rather than claiming model-editing power.",
  },
  {
    question: "Do you cover every AI provider in real time?",
    answer:
      "No. Observations come from sampled, rights-qualified collection on specific answer surfaces, within a disclosed observation window. We name the surface, market, language and period behind every observation rather than implying coverage of “all models” or live, continuous monitoring.",
  },
];

/** Section 12 — AI answer discoverability FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow="Questions, answered plainly" title="AI answer discoverability FAQ" center />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `aad-faq-${idx}`;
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
