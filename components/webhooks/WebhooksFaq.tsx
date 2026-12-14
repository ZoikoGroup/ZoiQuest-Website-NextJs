"use client";

import { useState } from "react";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`size-4 shrink-0 text-[#51696B] transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="m3.5 6 4.5 4.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const WEBHOOKS_FAQ_ITEMS = [
  {
    question: "Are ZoiQuest webhooks available now?",
    answer:
      "The outbound event service hasn't been confirmed as released. This page explains the design, and settings will appear for authorized admins once the service is verified.",
  },
  {
    question: "Will each event be delivered exactly once?",
    answer:
      "No. Network retries or replays can deliver the same event more than once, and arrival order isn't guaranteed. Receivers should deduplicate by event_id and order using timestamps or versions.",
  },
  {
    question: "Which signing algorithm is used?",
    answer:
      "The production signing scheme and key rotation policy are not published yet. Once a signing profile is signed off, it will be documented here along with verification steps.",
  },
  {
    question: "How many times is a failed delivery retried?",
    answer:
      "Retry counts and backoff timings are not published yet. Failed deliveries will only be retried under a bounded policy once observed and signed off.",
  },
  {
    question: "Does replaying an event create a new event?",
    answer:
      "No. A replay creates a new attempt_id for delivery tracking while keeping the original event_id so idempotency checks remain consistent.",
  },
  {
    question: "What should I include when asking for help?",
    answer:
      "Use the verified support route and include only non-sensitive context such as your tenant reference or attempt ID if applicable. Never include tokens, full payloads, or endpoint URLs.",
  },
] as const;

/** Section 13 — FREQUENTLY ASKED (Webhook questions, answered plainly) */
export default function WebhooksFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="webhooks-faq"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Webhook questions, answered plainly
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
              Frequently asked
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
            {WEBHOOKS_FAQ_ITEMS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] font-bold leading-[22px] text-[#07282C] sm:text-[16px]">
                      {question}
                    </span>
                    <ChevronIcon open={isOpen} />
                  </button>

                  {isOpen && (
                    <p className="mt-3 max-w-[700px] pr-6 text-[13px] leading-[20px] text-[#51696B] sm:text-[13.5px]">
                      {answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
