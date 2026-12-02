"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const FAQS = [
  {
    question: "How does ZoiQuest keep client engagements separate?",
    answer:
      "Each client is treated as an independent context, with its own market, language, method and scope. Workspace separation is a core design objective, and the specifics are confirmed with real tenant-isolation documentation — never shown with live client data on a public page.",
  },
  {
    question: "Can we compare clients against each other?",
    answer:
      "Not as a raw cross-client leaderboard. Clients operate in different markets with different scopes and methods, so ZoiQuest flags incompatible cohorts as not comparable rather than implying misleading league tables.",
  },
  {
    question: "Do you offer white-label and agency seats?",
    answer:
      "White-label branding, seat counts, client quotas and access levels depend on an approved agreement and confirmed SKU. We scope those details in a staffed commercial assessment rather than promising fixed agency tiers on a public page.",
  },
  {
    question: "Will clients see each other's data?",
    answer:
      "No. Workspaces and roles are scoped per engagement so non-crossing boundaries hold between unrelated clients, and one client's private data is never reused as another client's benchmark.",
  },
  {
    question: "Can we present this to clients as our own research?",
    answer:
      "Findings are packaged as evidence cards with source, observation window, definitions and caveats so client services can explain and defend recommendations clearly. Client-facing branding options are confirmed against an approved commercial agreement.",
  },
];

/** Section 14 — Questions, answered plainly (Agencies & consultancies FAQ) */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Questions, answered plainly"
          title="Agencies & consultancies FAQ"
          titleClassName={H2}
          center
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 max-w-[860px] lg:mt-16">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `agency-faq-${idx}`;
              return (
                <div key={item.question} className="border-b border-[#DCE8E8]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-5 text-left"
                  >
                    <span className="text-lg font-semibold leading-[28.8px] text-[#0C2E30]">
                      {item.question}
                    </span>
                    <Image
                      src="/images/challenge-agencies-consultancies/icons/faq-chevron.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className={`size-[22px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div id={panelId} className="max-w-[766px] px-1 pb-[22px]">
                      <p className="text-base leading-[25.6px] text-[#51696B]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
