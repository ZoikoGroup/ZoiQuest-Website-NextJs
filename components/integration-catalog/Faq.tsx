"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "What does a connector’s state mean?",
    answer:
      "It tells you what you can actually do: verified and available, available only to eligible organizations, invitation-only, or still in development. The state governs whether a working action appears.",
  },
  {
    question: "Why might I see no integrations listed?",
    answer:
      "If the signed public inventory is empty or still under review, the catalog shows an honest empty state rather than filling tiles with placeholder connectors.",
  },
  {
    question: "When does a “Connect” button appear?",
    answer:
      "Only when a connector is verified, live, tested and available to eligible organizations in an approved region. Eligibility-gated, invitation-only and in-development entries show truthful actions instead.",
  },
  {
    question: "Does a listing mean the data flows both ways?",
    answer:
      "No. Direction is declared explicitly per interface with evidence — typically what is read and from which verified source — never as an implied blanket two-way sync.",
  },
  {
    question: "Where do authentication and scopes live?",
    answer:
      "Authentication methods, token rules and authorization layers live on the API Overview page rather than in the connector catalog.",
  },
  {
    question: "How do partners get listed?",
    answer:
      "Partners submit through a verified, staffed intake route and pass product, security and legal review before any entry appears. A listing never implies an unsigned partnership or trademark license.",
  },
];

/** Section 13 — Integration catalog FAQ */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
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
              text="Integration catalog — FAQ"
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `ic-faq-${idx}`;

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
                      src="/images/integration-catalog/icons/faq-chevron.svg"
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
