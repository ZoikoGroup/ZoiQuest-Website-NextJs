"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Can I approve an action from this public page?",
    answer:
      "No. Public pages are for explanation only and carry no tenant data or approval controls. Reviews and decisions happen inside an isolated, signed-in tenant workspace.",
  },
  {
    question: "Does approving something mean it is carried out?",
    answer:
      "No. An approval authorizes one scoped intent within a time window; execution still depends on enabled connectors, revalidation at the point of use and acceptance by the destination.",
  },
  {
    question: "Can the person who asks also approve?",
    answer:
      "No. Requester, Policy, Approve, Execute and Audit permissions are kept separate so there is no implied self-approval on material actions.",
  },
  {
    question: "What happens if the evidence goes stale or the policy changes?",
    answer:
      "The action is placed in a safe hold and not executed. Stale evidence must be refreshed and re-submitted, and policy changes trigger re-evaluation under the current policy.",
  },
  {
    question: "Does a ZoiQuest approval carry into ZoikoVertex?",
    answer:
      "No. ZoikoVertex is a separate trust zone with its own entitlement, consent and policy. Nothing passes across boundaries automatically or inherits approval.",
  },
  {
    question: "Is this live today?",
    answer:
      "This page documents a proposed capability for human-reviewed actions. Nothing here executes live changes, and any execution requires separate enablement and authorization.",
  },
];

/** Section 14 — FAQ (Asked and answered) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(-1);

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
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `aga-faq-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#07282C]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/approve-governed-actions/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className={`size-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="px-1 pb-5 pr-8">
                      <p className="max-w-[790px] text-[15px] leading-6 text-[#4A5F62]">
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
