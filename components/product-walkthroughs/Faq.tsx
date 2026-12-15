"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/product-walkthroughs/icons/";

const FAQS = [
  {
    q: "Are these walkthroughs of the real product?",
    a: "They show how tasks are designed to work, using sample screens and data. Each one says whether the feature it shows is confirmed. For what's live today, book a demo.",
  },
  {
    q: "Can I try ZoiQuest in a sandbox?",
    a: "A try-it sandbox is not currently offered. It would publish only with fully synthetic datasets and strict environment isolation.",
  },
  {
    q: "Is there a video version?",
    a: "We start with written walkthroughs and annotated sample screens. Video versions are released only once accurate captions, full transcripts, and cleared media rights are in place.",
  },
  {
    q: "Do I need to sign in?",
    a: "No. Everything on Product walkthroughs is public and requires no sign-in or sales call.",
  },
  {
    q: "Are the numbers in the screenshots real?",
    a: "No. All specimen screens, answer blocks, and provenance panels use clearly labelled synthetic or placeholder values rather than live customer metrics.",
  },
  {
    q: "What happens when the product changes?",
    a: "Every walkthrough is re-verified with each product release so outdated steps are updated or withdrawn rather than left active.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / About walkthroughs
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Frequently asked"
            className={`mt-3 ${H2}`}
          />
        </div>

        <div className="mx-auto mt-14 max-w-[860px] divide-y divide-[#D9E5E5] border-b border-[#D9E5E5]">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.q} delay={0.03 * i}>
                <div className="py-7">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[18px] font-bold leading-[1.4] text-[#0C2E30] sm:text-[19px]">
                      {item.q}
                    </span>
                    <Image
                      src={`${ICON}faq-chevron.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-[15px] leading-[1.65] text-[#51696B]">
                      {item.a}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
