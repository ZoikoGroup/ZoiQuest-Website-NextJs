"use client";

import { useState } from "react";
import { Reveal } from "@/components/home";
import { ChevronDownIcon } from "./icons";
import { CONTAINER, CenteredIntro, Lines } from "./ui";

const FAQS = [
  {
    question: "Are ZoiQuest agents fully autonomous?",
    answer: (
      <Lines
        lines={[
          "No. The design limits agents by risk tier. Higher-risk actions need human approval, and actions outside policy are blocked.",
          "Which controls apply depends on the specific workflow deployed.",
        ]}
      />
    ),
  },
  {
    question: "Can a prompt or web page make an agent do something?",
    answer:
      "Text can suggest an action, but it can't authorize one. Prompts, retrieved pages, uploaded documents and agent-written plans are all treated as untrusted input. Permission is decided on the server against identity, data rights, the tool allowlist and any required approval.",
  },
  {
    question: "What happens if the policy service is down?",
    answer:
      "The action is denied and a redacted reference is kept. If a check can't complete, the action doesn't run. The design fails closed rather than open.",
  },
  {
    question: "Does stopping an action undo it?",
    answer:
      "Not necessarily. An emergency stop or revocation prevents new and pending actions within its scope, but effects that have already been carried out, such as a sent notification, may remain.",
  },
  {
    question: "Who can approve a reviewed action?",
    answer:
      "An independent person with resource-scoped authority. The person who requested the action can't approve it, and approvals expire on the server. If the policy or context changes, the action needs approving again.",
  },
  {
    question: "Is ZoiQuest’s agent safety certified?",
    answer:
      "No. This page describes the intended design, not a certification. Frameworks such as NIST AI RMF and the OWASP Top 10 lists guide our risk thinking, but they're referenced only. A control is shown as verified only when signed, dated evidence supports it.",
  },
];

/** Section 12 — Agent safety questions, answered plainly (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="Agent safety questions, answered plainly"
          title="Frequently asked"
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `as-faq-${idx}`;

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
