"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "Do tenants share servers?",
    answer: (
      <>
        <span className="lg:whitespace-nowrap">
          ZoiQuest&apos;s deployment model hasn&apos;t been confirmed yet.
          Logical isolation can run on shared infrastructure as long as every
        </span>
        <br className="hidden md:inline" /> access path enforces the policy, and
        it isn&apos;t the same thing as dedicated hosting.
      </>
    ),
  },
  {
    question: "Could someone change the tenant ID in a request?",
    answer:
      "A client-supplied tenant ID is never treated as proof. Requests are verified on the server against the authenticated principal, active tenant membership, resource ownership and action policy.",
  },
  {
    question: "Can AI answers include another tenant's data?",
    answer:
      "No. Private tenant overlays — including embeddings, retrieval context, answers, citations and feedback — are separated from the public index and from other tenants' views.",
  },
  {
    question: "What about caches and exports?",
    answer:
      "CDN, response and browser caches are isolated per tenant so responses never cross boundaries. Exports and delayed download links re-verify authorization before serving.",
  },
  {
    question: "Does a ZoiQuest grant work in ZoikoVertex?",
    answer:
      "No. ZoikoVertex runs under a separate product identity and grant. Tokens, authorization and billing entitlements are never inherited across products.",
  },
  {
    question: "Is tenant isolation certified?",
    answer:
      "This page describes the intended isolation model rather than a measured result or certification. Evidence claims carry explicit review statuses — Proposed, Pending, Verified, Expired, Disputed or Withdrawn.",
  },
];

/** Section 12 — Isolation questions, answered plainly (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Isolation questions, answered plainly
            </p>
            <SplitText
              as="h2"
              text="Frequently asked"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-12 flex max-w-[860px] flex-col lg:mt-[64px]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const isLast = idx === FAQS.length - 1;
              const panelId = `ti-faq-${idx}`;

              return (
                <div
                  key={item.question}
                  className={isLast ? "" : "border-b border-[#D9E5E5]"}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-7 text-left sm:py-[39px]"
                  >
                    <span className="text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/tenant-isolation/icons/faq-chevron.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className={`size-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="pb-7">
                      <p className="text-[14px] leading-[23.5px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[24.75px] min-[1400px]:tracking-normal">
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
