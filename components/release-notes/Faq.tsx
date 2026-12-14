"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/release-notes/icons/";

const FAQS = [
  {
    q: "Why are there no releases listed?",
    a: "We list a release only after it has shipped and its owner has verified it. None have been published here yet, and we'd rather show an empty page than invented history.",
  },
  {
    q: "Is there a public roadmap?",
    a: "No. Plans and roadmaps never appear on the release notes page — every changelog entry starts from a signed deployment record.",
  },
  {
    q: "What version numbering do you use?",
    a: "The exact versioning scheme is still to be decided and will be documented here alongside real releases once shipping begins.",
  },
  {
    q: "Does every change reach everyone at once?",
    a: "No. Each release note states the rollout scope explicitly — including plan tiers, regions and excluded workspaces — so customers know whether a change applies to them.",
  },
  {
    q: "What if a release note turns out to be wrong?",
    a: "We never quietly rewrite history. If a release is rolled back or a note needs correction, the original entry stays visible at its permanent URL with a dated revision log and replacement guidance.",
  },
  {
    q: "Can I get notified about new releases?",
    a: "RSS feeds, email digests and in-product notices are planned channels, but subscription options remain disabled until real releases and corrections are actively published.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / About release notes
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
                <div>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-8 text-left"
                  >
                    <span className="text-[18px] font-bold leading-[1.4] text-[#0C2E30] sm:text-[19px]">
                      {item.q}
                    </span>
                    <Image
                      src={`${ICON}faq-chevron.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      unoptimized
                    />
                  </button>
                  {isOpen ? (
                    <p className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#51696B]">
                      {item.a}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
