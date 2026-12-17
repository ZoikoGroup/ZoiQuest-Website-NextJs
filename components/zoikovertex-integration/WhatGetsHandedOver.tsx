import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/zoikovertex-integration/icons/";

const EVIDENCE_ROWS = [
  { key: "Source family", value: "Google Search Console" },
  { key: "Market & language", value: "United States · English" },
  { key: "Observed", value: "1–28 Nov 2026" },
  { key: "Confidence", value: "Medium · desktop only, 412 queries" },
  { key: "Usage rights", value: "Cleared for internal use" },
] as const;

const PROPOSAL_ROWS = [
  { key: "Target", value: "example.test/guides/trail-shoes" },
  { key: "Change", value: "Update the page title to match the guide" },
  { key: "Approver", value: "Content lead, Brand 1" },
  { key: "Proposal version", value: "v3 · locked for review" },
  { key: "Expires", value: "18 Dec 2026, 17:00 IST" },
] as const;

export default function WhatGetsHandedOver() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_496px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / What gets handed over
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Evidence and a proposal travel together" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              The reviewer sees where the suggestion came from and exactly what
              would change. Nothing here has any effect: it&apos;s a made-up
              example.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-12 grid grid-cols-1 items-center gap-5 lg:grid-cols-[1fr_auto_1fr]">
            <article className="rounded-[20px] border border-[#DCE8E8] bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={`${ICON}card-evidence.svg`}
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#0A6B66]">
                    ZOIQUEST EVIDENCE
                  </span>
                </div>
                <span className="rounded-full bg-[#FCEDE4] px-3 py-1 text-xs font-bold text-[#8A3A12]">
                  SPECIMEN
                </span>
              </div>

              <dl className="divide-y divide-[#EDF3F3] border-t border-[#EDF3F3]">
                {EVIDENCE_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-4"
                  >
                    <dt className="text-sm text-[#4C6669]">{row.key}</dt>
                    <dd className="text-sm font-bold text-[#0C2E30]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>

            <div className="flex items-center justify-center py-2 lg:px-2">
              <Image
                src={`${ICON}handoff-arrow.svg`}
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 rotate-90 lg:rotate-0"
                aria-hidden="true"
              />
            </div>

            <article className="rounded-[20px] border border-[#DCE8E8] bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-2">
                  <Image
                    src={`${ICON}card-proposal.svg`}
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#10535A]">
                    PROPOSED ACTION
                  </span>
                </div>
                <span className="rounded-full bg-[#EEF3F3] px-3 py-1 text-xs font-bold text-[#4C6669]">
                  NO SIDE EFFECTS
                </span>
              </div>

              <dl className="divide-y divide-[#EDF3F3] border-t border-[#EDF3F3]">
                {PROPOSAL_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[140px_1fr] sm:gap-4"
                  >
                    <dt className="text-sm text-[#4C6669]">{row.key}</dt>
                    <dd className="text-sm font-bold text-[#0C2E30]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
