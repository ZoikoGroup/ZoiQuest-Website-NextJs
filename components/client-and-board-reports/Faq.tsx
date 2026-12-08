"use client";

import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ChevronDownIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What goes into a client report?",
    answer:
      "Seven parts in a fixed order: scope, a reading of relevant changes, source-scoped metrics, what they mean, prioritised actions with owners and review dates, the evidence behind them, and the controls — reviewer approvals, permissions, retention and corrections.",
  },
  {
    question: "How does a board brief differ?",
    answer:
      "It follows the same order with less density: a concise executive narrative, a few material KPIs with visible caveats, risks and confidence limits, and an explicit decision ask with options, a recommendation and one accountable owner. Technical detail moves to a protected appendix.",
  },
  {
    question: "Who approves a report?",
    answer:
      "A named human reviewer who is not the author. Approval of the content is a separate step from issuing it, so the person who signs off is not automatically the person allowed to send it. Nothing is published automatically.",
  },
  {
    question: "Can a report show a number that is unknown?",
    answer:
      "No. Unknown, unavailable, private or incompatible figures are shown as that state, with a reason — never as zero. A report should say what is missing rather than fill the gap.",
  },
  {
    question: "Are export formats guaranteed?",
    answer:
      "No. DOCX, PDF and PPTX are proposed formats; availability depends on the approved release. A tagged PDF would be offered only if available, and every chart comes with a text and table alternative.",
  },
];

/** Section 22 — Questions, answered plainly (asked and answered) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center">
            <Eyebrow>Questions, answered plainly</Eyebrow>
            <SplitText as="h2" text="Asked and answered" className={H2_FIT} />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `cbr-faq-${idx}`;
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
                    <ChevronDownIcon
                      className={`size-5 shrink-0 text-[#466B6F] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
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
