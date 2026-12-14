"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/documentation/icons/";

const FAQS = [
  {
    q: "Why are so few guides published?",
    a: "A guide is published only once the feature it describes has been released and tested, and an independent reviewer has approved it. We'd rather show fewer guides than wrong ones.",
  },
  {
    q: "Do I need an account to read the docs?",
    a: "No. Public product guides, getting-started steps and glossary definitions are readable without signing in, while account-specific setup details note the required workspace role up front.",
  },
  {
    q: "Where's the API reference?",
    a: "Developer guides and API endpoint references stay withheld until the underlying endpoints, schemas and rate-limit behavior are released and signed off.",
  },
  {
    q: "Is there a sandbox I can try?",
    a: "Interactive sandbox access will be linked directly from the developer and getting-started guides once the public sandbox environment is available.",
  },
  {
    q: "How do I know a guide is up to date?",
    a: "Every published guide carries its matching product version, lifecycle status badge and last review date right at the top of the page.",
  },
  {
    q: "Are the docs available in other languages?",
    a: "Guides launch in English first so every step can be reviewed against the active UI labels before localized editions are introduced.",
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
              / Documentation questions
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
                <div className="py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[18px] font-bold leading-[1.4] text-[#0C2E30] sm:text-[20px]">
                      {item.q}
                    </span>
                    <Image
                      src={`${ICON}faq-chevron.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-[16px] leading-[1.65] text-[#51696B]">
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
