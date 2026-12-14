"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { Reveal } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICONS = "/images/market-demand/icons/";

const FAQS = [
  {
    q: "What is market demand?",
    a: "Interest in, or desire for, a product, service or category within a population, territory and period. Digital activity signals are only partial proxies for it.",
  },
  {
    q: "How can search signals inform market demand?",
    a: "Search activity shows which topics people actively query within a declared territory, language and period. Treated as one partial proxy alongside source, sample and method limits, it helps identify emerging or shifting interest.",
  },
  {
    q: "Is a search interest index the same as search volume?",
    a: "No. A relative index is scaled around a declared baseline to show directional change, whereas absolute search volume requires separately validated event counts with stated units and coverage.",
  },
  {
    q: "Can different countries be compared directly?",
    a: "Only when both views pass the comparability gate — sharing aligned territory level, compatible language settings, identical observation class, source unit, period boundaries, baseline and metric revision.",
  },
  {
    q: "What is seasonal demand?",
    a: "Recurring shifts in interest that repeat across comparable calendar periods once coverage, sampling and provider method changes have been ruled out.",
  },
  {
    q: "Do demand signals prove sales or revenue potential?",
    a: "No. Interest proxies never establish revenue, conversion rates or addressable market size. They help teams form and prioritise hypotheses for separate validation.",
  },
  {
    q: "How do estimates differ from observations?",
    a: "Observed signals come directly from measured collection with disclosed sample and timing; estimated signals are modelled from proxies, and forecast views project future paths under stated uncertainty.",
  },
  {
    q: "Can ZoiQuest guarantee accurate demand forecasts?",
    a: "No. Forecasts carry scenario bounds and assumptions rather than guaranteed outcomes, so limits and confidence context are always surfaced beside the chart.",
  },
  {
    q: "What does “no data” mean?",
    a: "ZoiQuest separates Empty (N/A — uncollected or rights not granted), Zero (0 — complete source universe with validated zero events), and Stale (older or restated snapshot with timestamp).",
  },
  {
    q: "Does ZoiQuest offer live market-demand measurement today?",
    a: "Availability depends on approved sources, territory rights and licensed data coverage. Nothing uncollected or unverified is presented as live.",
  },
] as const;

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Questions, answered plainly"
          title="Questions about market demand"
          titleClassName={H2}
          center
        />

        <div className="mx-auto mt-14 flex max-w-[860px] flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.q} delay={0.03 * i}>
                <div className="rounded-[20px] border border-[#DCE8E8] bg-white px-[26px] py-[22px]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[17px] font-bold leading-[1.4] text-[#07282C]">
                      {item.q}
                    </span>
                    <Image
                      src={`${ICONS}faq-chevron.svg`}
                      alt=""
                      width={20}
                      height={20}
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                      unoptimized
                    />
                  </button>
                  {isOpen ? (
                    <p className="mt-3 pr-8 text-[15px] leading-[1.6] text-[#4A5F62]">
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
