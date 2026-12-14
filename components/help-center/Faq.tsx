"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/help-center/icons/";

const FAQS = [
  {
    q: "What's the difference between Help center and Documentation?",
    a: "The Help center starts from a problem and helps you fix it. Documentation explains how features work and how to use them.",
  },
  {
    q: "Do I need to sign in to get help?",
    a: "No. Published troubleshooting articles and common-symptom checklists stay readable without signing in, and only account-specific recovery steps note the workspace role needed.",
  },
  {
    q: "Is there live chat?",
    a: "No chat widget appears on this page until a staffed live-chat team is in place and ready to answer.",
  },
  {
    q: "Is what I type into search stored?",
    a: "Search stays disabled until verified answers are published, and we advise never typing passwords, API keys, tokens, or customer records into any search box.",
  },
  {
    q: "How do I check if ZoiQuest is down?",
    a: "The Service status banner displays live outage information only once connected to an official signed status feed; until then, it explicitly reports Unknown rather than assuming all systems are healthy.",
  },
  {
    q: "An answer didn't work. What now?",
    a: "Every troubleshooting answer ends with a Still stuck step that routes you to a verified Contact support channel with only the error wording and relevant context.",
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
              / About the Help center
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
