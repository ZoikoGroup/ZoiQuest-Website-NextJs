"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/contact-support/icons/";

const FAQS = [
  {
    q: "Why aren't there any contact details yet?",
    a: "We publish an address or channel only after the team that answers it confirms it's monitored. Showing an unmonitored inbox would be worse than showing none.",
  },
  {
    q: "How fast will you reply?",
    a: "Response-time targets are withheld until a team owns and staffs the channel. Once committed by the channel owner, expected reply windows appear alongside the route.",
  },
  {
    q: "Can I check the status of my request?",
    a: "When the intake system confirms receipt, it returns a real case reference such as ZQ-SUP-2026-004817 so you can follow up directly.",
  },
  {
    q: "Can I attach screenshots or files?",
    a: "File uploads stay disabled until automated malware scanning is in place. Until then, describe only the error wording and steps to reproduce — never attach secrets or logs.",
  },
  {
    q: "Someone claiming to be ZoiQuest support contacted me. Is it real?",
    a: "Real ZoiQuest support reaches you only from our verified official domain and will never ask for your password, one-time code, or full card or bank numbers. Report unexpected messages without replying.",
  },
  {
    q: "I need to make a privacy request. Where do I go?",
    a: "Data access, correction and deletion requests belong to the Privacy center and our Data Protection team so they are handled on dedicated privacy workflows.",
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
              / About contacting support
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
