"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    q: "If data is public, can I reuse it freely?",
    a: (
      <>
        <span className="lg:whitespace-nowrap">
          No. Being publicly visible doesn&apos;t by itself give the right to
          redistribute, train on or sublicense data. Each source&apos;s actual
          terms
        </span>
        <br className="hidden md:inline" /> apply.
      </>
    ),
  },
  {
    q: "Who owns what ZoiQuest generates?",
    a: (
      <>
        Generated outputs depend on the customer inputs, source rights, and
        applicable agreement terms, and can carry restrictions from the sources
        they draw on.
      </>
    ),
  },
  {
    q: "Does ZoiQuest own the data I upload?",
    a: (
      <>
        No. Customer inputs remain subject to your own terms, and ZoiQuest does
        not take ownership of your uploaded data by ingesting it.
      </>
    ),
  },
  {
    q: "Is my data used to train models?",
    a: (
      <>
        Training is treated as a separate right from indexing, retrieval, or
        viewing and is never assumed from permission to access or display a
        source.
      </>
    ),
  },
  {
    q: "What happens if a source licence is withdrawn?",
    a: (
      <>
        New use is blocked immediately once recorded, caches and queued exports
        are invalidated, cleanup is tracked until confirmed, and a dated note is
        published.
      </>
    ),
  },
  {
    q: "Is this page legal advice?",
    a: (
      <>
        No. This page provides a proposed structural explanation of rights and
        licensing boundaries rather than legal advice or a formal assessment for
        your data.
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
            / Rights questions, answered plainly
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
                      src="/images/data-rights-and-licensing/icons/faq-chevron.svg"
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
                    <p className="pb-7 text-[13px] font-normal leading-[22px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[13.5px] min-[1400px]:leading-[23px] min-[1400px]:tracking-[-0.015em]">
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
