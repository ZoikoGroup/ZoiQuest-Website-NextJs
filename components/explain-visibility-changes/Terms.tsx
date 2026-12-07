"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TERMS = [
  {
    term: "Visibility change",
    meaning:
      "A difference in a named, observable metric between two eligible periods.",
    not: "that a search engine update caused it",
  },
  {
    term: "Clicks",
    meaning:
      "Reported user selections from a search surface within the chosen property and window.",
    not: "unique site visitors or completed conversions",
  },
  {
    term: "Impressions",
    meaning:
      "Provider-defined appearances of an eligible result or surface within the observation scope.",
    not: "guaranteed attention, reads or brand awareness",
  },
  {
    term: "Average position",
    meaning:
      "An aggregated summary across included queries, devices and dates for the selected scope.",
    not: "the fixed rank seen by every individual searcher",
  },
  {
    term: "AI mention or citation",
    meaning:
      "An observed brand reference or linked source inside an eligible, sampled set of AI answers.",
    not: "universal inclusion or guaranteed referral volume",
  },
  {
    term: "Baseline period",
    meaning:
      "A named, complete prior window in the same timezone used as a reference point.",
    not: "an assumption of what performance ought to be",
  },
  {
    term: "Trend",
    meaning:
      "Directional movement across comparable intervals within the stated coverage boundaries.",
    not: "a causal explanation or a future forecast",
  },
  {
    term: "Data anomaly",
    meaning:
      "A dated logging, freshness or aggregation irregularity on the provider side when known.",
    not: "a defect on your own site or content",
  },
  {
    term: "Hypothesis",
    meaning:
      "A candidate area to investigate against primary source evidence.",
    not: "a proven root cause",
  },
  {
    term: "Unknown cause",
    meaning:
      "The honest state when selected evidence cannot isolate why a metric shifted.",
    not: "a failure of measurement or proof that nothing changed",
  },
];

function TermItem({
  item,
  idx,
  openIndex,
  setOpenIndex,
}: {
  item: (typeof TERMS)[number];
  idx: number;
  openIndex: number;
  setOpenIndex: (i: number) => void;
}) {
  const isOpen = openIndex === idx;
  const panelId = `evc-term-${idx}`;
  return (
    <div
      className={idx === 4 ? "" : "border-t border-[#DCE8E8]"}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-1 py-[22px] text-left"
      >
        <span className="text-[21px] font-bold leading-[26.77px] tracking-[-0.01em] text-[#07282C]">
          {item.term}
        </span>
        <Image
          src="/images/explain-visibility-changes/icons/terms-chevron.svg"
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
        <div id={panelId} className="flex flex-col gap-[14px] px-1 pb-5">
          <p className="text-[15px] leading-6 text-[#4A5F62]">{item.meaning}</p>
          <div className="inline-flex w-full items-start gap-2 rounded-[10px] bg-[#FBF2F2] px-3 py-2.5">
            <Image
              src="/images/explain-visibility-changes/icons/terms-not-alert.svg"
              alt=""
              width={14}
              height={14}
              unoptimized
              className="mt-0.5 size-[14px] shrink-0"
            />
            <span className="text-[14px] leading-[17.85px] text-[#8C2A33]">
              Not: {item.not}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/** Section 03 — TERMS (Ten terms, and what each must not be taken to mean) */
export default function Terms() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Plain definitions
              </p>
              <SplitText
                as="h2"
                lines={["Ten terms, and what each", "must not be taken to", "mean"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div className="lg:py-[52px]">
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Open any term. Each says what it means here, and the
                <br className="hidden md:inline" /> conclusion it must never be
                stretched into.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div
            className="relative mt-12 h-[260px] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[360px] lg:mt-16 lg:h-[417px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #0F5058 0%, #07282C 100%)",
            }}
          >
            <Image
              src="/images/explain-visibility-changes/terms-magnifying-laptop.png"
              alt="Magnifying glass on a laptop"
              fill
              sizes="(max-width: 1440px) 100vw, 1240px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-12 grid grid-cols-1 gap-x-16 lg:mt-16 lg:grid-cols-2">
            <div className="flex flex-col">
              {TERMS.slice(0, 4).map((item, i) => (
                <TermItem
                  key={item.term}
                  item={item}
                  idx={i}
                  openIndex={openIndex}
                  setOpenIndex={setOpenIndex}
                />
              ))}
            </div>
            <div className="flex flex-col border-t border-[#DCE8E8] lg:border-t-0">
              {TERMS.slice(4).map((item, i) => (
                <TermItem
                  key={item.term}
                  item={item}
                  idx={i + 4}
                  openIndex={openIndex}
                  setOpenIndex={setOpenIndex}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
