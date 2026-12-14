"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TABS = [
  {
    id: "merchant",
    label: "Merchant / commerce lead",
    icon: "/images/explore-commerce-demand/icons/tab-merchant.svg",
    iconStartsWhite: true,
    headline: (
      <>
        Find potential product and category demand without equating searches to
        <br className="hidden min-[1400px]:inline" /> orders.
      </>
    ),
    body: "Signal family, units, coverage and limits come before any recommendation.",
  },
  {
    id: "catalog",
    label: "Catalog / data quality",
    icon: "/images/explore-commerce-demand/icons/tab-catalog.svg",
    iconStartsWhite: false,
    headline:
      "Spot missing attributes, feed gaps and variant mismatches before they confuse shoppers.",
    body: "Required and recommended fields, identifiers and stock alignment checked across feeds and pages.",
  },
  {
    id: "seo",
    label: "SEO & content",
    icon: "/images/explore-commerce-demand/icons/tab-seo.svg",
    iconStartsWhite: false,
    headline:
      "Separate search query interest from on-page product eligibility without guessing outcomes.",
    body: "Structured attributes, clear category hierarchy and verifiable observations separated from promises.",
  },
  {
    id: "marketplace",
    label: "Marketplace operator",
    icon: "/images/explore-commerce-demand/icons/tab-marketplace.svg",
    iconStartsWhite: false,
    headline:
      "Keep marketplace visibility rules separate from merchant feeds and unlicensed excerpts.",
    body: "Source provenance, listing eligibility and comparison gates remain explicit before review.",
  },
  {
    id: "enterprise",
    label: "Enterprise multi-market",
    icon: "/images/explore-commerce-demand/icons/tab-enterprise.svg",
    iconStartsWhite: false,
    headline:
      "Hold cross-market comparisons until currency, tax, unit scope and coverage align.",
    body: "Markets are evaluated within shared definitions so no incompatible baseline is forced together.",
  },
];

/** Section 04 — AUDIENCE TABS (Pick the question you’re asking) */
export default function AudienceTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = TABS[activeIndex];

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Who it helps
            </p>
            <SplitText
              as="h2"
              text="Pick the question you’re asking"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Audience perspectives"
            className="mx-auto mt-12 flex max-w-[1020px] flex-wrap items-center justify-center gap-x-[11px] gap-y-[12px] lg:mt-[64px]"
          >
            {TABS.map((tab, idx) => {
              const isActive = idx === activeIndex;
              const imgFilterClass = tab.iconStartsWhite
                ? isActive
                  ? ""
                  : "brightness-0 opacity-90"
                : isActive
                  ? "brightness-0 invert"
                  : "";

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex h-[51px] cursor-pointer items-center gap-2.5 rounded-full border px-[23px] text-[16px] font-semibold leading-[20.4px] transition-colors ${
                    isActive
                      ? "border-[#10535A] bg-[#10535A] text-white"
                      : "border-[#DCE8E8] bg-white text-[#07282C] hover:border-[#0A766F]/40"
                  }`}
                >
                  <Image
                    src={tab.icon}
                    alt=""
                    width={18}
                    height={18}
                    className={`h-[18px] w-[18px] shrink-0 ${imgFilterClass}`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div
            role="tabpanel"
            className="mt-6 flex min-h-[208px] flex-col items-start gap-6 rounded-[28px] border border-[#DCE8E8] bg-white px-7 py-10 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:flex-row sm:px-[57px] sm:py-[49px]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
              <Image
                src="/images/explore-commerce-demand/icons/tab-card-icon.svg"
                alt=""
                width={22}
                height={22}
              />
            </div>

            <div>
              <h3 className="max-w-[980px] text-2xl font-bold leading-[1.25] tracking-[-0.02em] text-[#07282C] sm:text-[28px] sm:leading-[35px]">
                {activeTab.headline}
              </h3>
              <p className="mt-3 text-[17px] leading-[27.2px] text-[#4A5F62]">
                {activeTab.body}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
