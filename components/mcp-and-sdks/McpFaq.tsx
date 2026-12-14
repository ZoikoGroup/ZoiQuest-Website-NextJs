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

const MCP_FAQ_ITEMS = [
  {
    question: "Can I connect to a ZoiQuest MCP server today?",
    answer:
      "Not yet. MCP access hasn't been verified for public release, and no server address is published. This page will change once there's signed release evidence.",
  },
  {
    question: "Which MCP version does ZoiQuest support?",
    answer:
      "No protocol revision is verified or supported yet. The compatibility table lists what each dimension will state once conformance tests are published.",
  },
  {
    question: "Is there an official ZoiQuest SDK package?",
    answer:
      "No ZoiQuest SDK package is published yet. Any package shown before release is a non-installable specimen, and external MCP SDKs do not guarantee compatibility.",
  },
  {
    question: "Could a model trick a tool into doing something?",
    answer:
      "Model output and retrieved tool results are treated as untrusted data, not instructions that grant authority. Server-side policy checks, declared effect classes and human confirmation guard sensitive actions.",
  },
  {
    question: "What data would a connection be able to access?",
    answer:
      "Access would be bound to scoped tokens, explicit user consent, and server-side principal, tenant and object checks on every call, with immediate revocation when grants are withdrawn.",
  },
  {
    question: "Is this integration certified secure?",
    answer:
      "No. The security principles on this page draw from OWASP's MCP guidance and are not a security certification or guarantee of any implementation.",
  },
] as const;

/** Section 14 — FREQUENTLY ASKED (MCP questions, answered plainly) */
export default function McpFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="mcp-faq" className="w-full bg-white py-14 sm:py-16 lg:py-20">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px]">
          <div className="text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / MCP questions, answered plainly
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
              Frequently asked
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
            {MCP_FAQ_ITEMS.map(({ question, answer }, index) => {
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
