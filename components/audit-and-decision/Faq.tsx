"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    q: "Is every decision audited?",
    a: (
      <>
        <span className="lg:whitespace-nowrap">
          We don&apos;t claim that. Coverage depends on which sources are
          instrumented. Those that aren&apos;t are listed as unknown until a
        </span>
        <br className="hidden md:inline" /> signed source inventory and gap
        monitoring exist.
      </>
    ),
  },
  {
    q: "Are the logs immutable?",
    a: (
      <>
        Not claimed yet. Append-only storage, digests, and signatures are
        proposed controls and will not be called immutable until verified.
      </>
    ),
  },
  {
    q: "Does a record show why the AI decided something?",
    a: (
      <>
        No. A record captures the rule version and reason category used to
        evaluate a request; hidden model reasoning is never captured.
      </>
    ),
  },
  {
    q: 'If a decision says "allow", did the action happen?',
    a: (
      <>
        Not necessarily. Policy evaluation, execution attempt, and downstream
        effect are recorded separately and each requires its own evidence.
      </>
    ),
  },
  {
    q: "Who can see audit records?",
    a: (
      <>
        Scoped roles such as tenant auditors and security responders would
        access records only through a protected, signed-in viewer, not this
        page.
      </>
    ),
  },
  {
    q: "Is the audit trail certified?",
    a: (
      <>
        No certification is claimed here. The design is currently proposed, with
        coverage status, retention periods, and integrity verification not yet
        verified.
      </>
    ),
  },
];

/** Section 14 — FAQ (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F4F8F8] py-[84px] md:py-[104px] lg:py-[120px]">
      <div className={CONTAINER}>
        <Reveal className="text-center">
          <div className="mb-[15px] text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
            / Audit questions, answered plainly
          </div>
          <SplitText
            text="Frequently asked"
            as="h2"
            className="text-[36px] font-bold leading-[41px] tracking-[-0.03em] text-[#0C2E30] md:text-[42px] md:leading-[47px] lg:text-[48px] lg:leading-[53.76px]"
          />
        </Reveal>

        <div className="mx-auto mt-[52px] max-w-[860px] lg:mt-[64px]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal
                key={item.q}
                delay={idx * 40}
                className="border-b border-[#D9E5E5]"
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
                      src="/images/audit-and-decision/icons/faq-chevron.svg"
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
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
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
