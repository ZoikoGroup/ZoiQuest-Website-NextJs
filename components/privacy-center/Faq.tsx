"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    q: "How long will my request take?",
    a: (
      <>
        <span className="lg:whitespace-nowrap">
          Timelines depend on your request and the law that applies. We&apos;ll publish specific time frames only once the region, the
        </span>
        <br className="hidden md:inline" /> responsible entity and the rules for when the clock starts and stops have been confirmed.
      </>
    ),
  },
  {
    q: "Will you delete all my data?",
    a: (
      <>
        Not automatically. Deletion requests are reviewed against legal, security, audit, and contractual retention obligations before any record is removed.
      </>
    ),
  },
  {
    q: "Why do you need to verify my identity?",
    a: (
      <>
        Identity checks stop another person from reading, changing, or deleting your information. Verification stays proportional to the risk of the request.
      </>
    ),
  },
  {
    q: "Can I make a request for someone else?",
    a: (
      <>
        Yes, an authorized representative may submit a request on another person&apos;s behalf with written permission or proof of legal authority, plus verification of both parties.
      </>
    ),
  },
  {
    q: "Does this cover ZoikoVertex?",
    a: (
      <>
        No. ZoikoVertex is a separate product with its own privacy notices, channels, and rights workflows. This page covers ZoiQuest only.
      </>
    ),
  },
  {
    q: "Is ZoiQuest GDPR certified?",
    a: (
      <>
        ZoiQuest does not claim GDPR certification here. Applicable controller details, legal bases, and notice status remain under legal review and drafting.
      </>
    ),
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-[84px] md:py-[104px] lg:py-[120px]">
      <div className={CONTAINER}>
        {/* Section Heading */}
        <Reveal className="text-center">
          <div className="mb-[15px] text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
            / Privacy questions, answered plainly
          </div>
          <SplitText
            text="Frequently asked"
            as="h2"
            className="text-[36px] font-bold leading-[41px] tracking-[-0.03em] text-[#0C2E30] md:text-[42px] md:leading-[47px] lg:text-[48px] lg:leading-[53.76px]"
          />
        </Reveal>

        {/* Accordion */}
        <div className="mx-auto mt-[52px] max-w-[860px] lg:mt-[64px]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const hasBottomBorder = idx < FAQS.length - 1;
            return (
              <Reveal
                key={item.q}
                delay={idx * 40}
                className={hasBottomBorder ? "border-b border-[#D9E5E5]" : ""}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[88px] w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:opacity-85 lg:h-[104px] lg:py-0"
                >
                  <span className="text-[17px] font-bold leading-[24px] text-[#0C2E30] lg:text-[19px] lg:leading-[25.95px]">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? "" : "rotate-180"
                    }`}
                  >
                    <Image
                      src="/images/privacy-center/icons/faq-chevron.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="h-5 w-5"
                    />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-7 text-[13.5px] font-normal leading-[22.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15px] min-[1400px]:leading-[24.75px] min-[1400px]:tracking-[-0.01em]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
