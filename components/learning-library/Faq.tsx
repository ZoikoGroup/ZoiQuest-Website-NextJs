"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    q: "Why aren't there any lessons yet?",
    a: (
      <>
        <span className="lg:whitespace-nowrap">
          Each lesson is published only after an expert review and an
          accessibility check. We&apos;d rather launch with a few accurate
        </span>
        <br className="hidden md:inline" /> lessons than many unchecked ones.
      </>
    ),
  },
  {
    q: "Do I need an account?",
    a: (
      <>
        No. You can follow learning paths at your own pace with no sign-up or
        account required.
      </>
    ),
  },
  {
    q: "Will I get a certificate?",
    a: (
      <>
        No. We do not issue course certificates, badges, or track completion
        scores.
      </>
    ),
  },
  {
    q: "Are the examples from real companies?",
    a: (
      <>
        No. Every worked example uses clearly fictional brands like
        &ldquo;Northpeak&rdquo; and marked specimen numbers rather than real
        customer results.
      </>
    ),
  },
  {
    q: "Can I watch lessons as videos?",
    a: (
      <>
        Every lesson works as readable text first. Video is published only after
        both accurate captions and a full text transcript are ready.
      </>
    ),
  },
  {
    q: "Will these lessons get me cited by AI answers?",
    a: (
      <>
        No outcome is promised. Lessons teach reproducible observation and
        sourced writing habits while noting clearly where AI platform behavior
        varies.
      </>
    ),
  },
];

/** Section 15 — FAQ (Frequently asked) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#F4F8F8] py-[84px] md:py-[104px] lg:py-[120px]">
      <div className={CONTAINER}>
        <Reveal className="text-center">
          <div className="mb-[15px] text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
            / About the library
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
                      src="/images/learning-library/icons/faq-chevron.svg"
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
