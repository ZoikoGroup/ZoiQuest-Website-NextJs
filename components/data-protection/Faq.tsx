"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/data-protection/icons/";

const FAQS = [
  {
    q: "Is ZoiQuest GDPR compliant?",
    a: "We don't make a blanket compliance claim. Whether a law applies, and what ZoiQuest's role is under it, depends on the processing purpose and the contract, and counsel has to confirm it. Approved legal notices will appear in the Privacy Center.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "Not by default (status: Policy not established). Any use of customer or connected data to train or improve models requires its own explicit scope and an owner-approved policy.",
  },
  {
    q: "How long is data kept?",
    a: "A universal retention schedule is not established yet (unknown, not \"none\"). Final triggers, deletion windows, backups and legal holds depend on the data class, contract and legal review.",
  },
  {
    q: "Does my data stay in my region?",
    a: "Where data resides and which cross-border transfer mechanisms apply depend on the licensed source or vendor, signed agreement and legal review — no blanket residency guarantee is made ahead of documented evidence.",
  },
  {
    q: "Are derived metrics anonymous?",
    a: "Not automatically. Even aggregated or inferred metrics can carry source limits or re-identification risk, so lineage, coverage and caveats remain attached.",
  },
  {
    q: "Can ZoikoVertex use my ZoiQuest data?",
    a: "Not automatically. Public information, private tenant overlay data and ZoikoVertex sit behind separate domain boundaries; moving anything across requires an explicit positive grant checked for purpose, entitlements, rights, consent or authority, and audit.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-[#F4F8F8] pb-20 pt-4 lg:pb-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#0A6B66]">
              / Data questions, answered plainly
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
