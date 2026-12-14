"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Is the ZoiQuest API publicly available?",
    answer:
      "This page doesn’t confirm that. Access is approval-gated; whether an API and version exist for your organization is established through a verified access route, not a self-serve signup.",
  },
  {
    question: "How do I authenticate?",
    answer:
      "The credential type, issuer and token handling are defined by the API version your organization is approved for. There is no single universal grant — use only the documented method for your approved version over TLS.",
  },
  {
    question: "Are the code samples real endpoints?",
    answer:
      "No. Every endpoint, reserved .example host, header and placeholder token on this page is an illustrative specimen only. Work from your versioned, contract-backed reference once access is approved.",
  },
  {
    question: "What does a scope actually grant?",
    answer:
      "A scope is only one layer of authorization and never overrides the others around it. Access is granted only when organization agreement, tenant permission, dataset scope and token scope all agree.",
  },
  {
    question: "What should I send to support?",
    answer:
      "Send the normalized error’s request_id and a clear description of what failed through the sanctioned support route. Never paste bearer tokens, secrets, private headers or full request payloads.",
  },
  {
    question: "Can I use a ZoiQuest token with ZoikoVertex?",
    answer:
      "No. ZoiQuest and ZoikoVertex stay strictly separate, and you should never reuse a token, credential or scope across that boundary.",
  },
];

/** Section 14 — API overview FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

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
              text="API overview — FAQ"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ao-faq-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-[18px] font-semibold leading-[28.8px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/api-overview/icons/faq-chevron.svg"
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
                    <div id={panelId} className="pb-5 pr-8">
                      <p className="max-w-[766px] text-[16px] leading-[25.6px] text-[#51696B]">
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
