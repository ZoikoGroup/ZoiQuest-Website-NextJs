"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "Can ZoiQuest fill in a template for me?",
    a: (
      <>
        No. Templates are structures for you to complete with your own evidence.
        We don&apos;t generate reports or pull live data into
        <br className="hidden lg:inline" /> them.
      </>
    ),
  },
  {
    q: "When can I download Word or Excel versions?",
    a: "Word (.docx), Excel (.xlsx), and PDF exports will appear with download buttons once each file is checked for accessibility, reuse rights, and integrity.",
  },
  {
    q: "Do I need an account?",
    a: "No account is needed to read, fill in, or print online worksheets once published.",
  },
  {
    q: "Can I reuse templates for clients?",
    a: "Each template page lists clear reuse and attribution terms before you start, so you know what can be adapted and shared.",
  },
  {
    q: "Are the example numbers real?",
    a: 'No. Every example value and sample row marked "Specimen" is synthetic illustrative data, never live customer figures.',
  },
  {
    q: "Will using these templates improve my rankings?",
    a: "No ranking outcome is promised. Templates provide a clear structure for recording evidence, facts, hypotheses, and open questions.",
  },
];

/** Section 14 — FAQ (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F4F8F8] py-[84px] md:py-[104px] lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal className="text-center">
          <div className="mb-[15px] text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
            / About templates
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
                      src="/images/tools-templates/icons/faq-chevron.svg"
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
                    <p className="pb-7 text-[15px] font-normal leading-[24.75px] tracking-normal text-[#51696B]">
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
