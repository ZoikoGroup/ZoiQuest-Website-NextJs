"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

interface ContextRow {
  label: string;
  value: string;
}

const CONTEXT_ROWS: readonly ContextRow[] = [
  { label: "Search surface", value: "Google Search - Web results" },
  {
    label: "Country & language",
    value: "United States \u00b7 English (en-US)",
  },
  { label: "Device", value: "Mobile - Android, Chrome" },
  { label: "Captured", value: "12 Dec 2026, 10:42 AM PST" },
  { label: "Source family", value: "Licensed SERP data provider" },
  {
    label: "Usage rights",
    value: "Internal analysis only - no redistribution",
  },
  {
    label: "Known limits",
    value: "Internal analysis only - no redistribution",
  },
] as const;

function VolatilityIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2 8.5h3l1.75-4.5 2.5 9 1.75-4.5H14"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PersonalizationIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="8"
        cy="5.25"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3.5 13.25c0-2.1 2-3.5 4.5-3.5s4.5 1.4 4.5 3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GapsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m4.25 4.25 7.5 7.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SamplingIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 5h2.25l6.5 6h2.25M11.5 3.5l2 1.5-2 1.5M2.5 11h2.25l1.75-1.6M9.5 6.6l1.75-1.6h2.25M11.5 9.5l2 1.5-2 1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RecencyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 4.75V8l2.25 1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FRESHNESS_CAVEATS = [
  {
    title: "Volatility",
    description: "Results can change within hours.",
    Icon: VolatilityIcon,
  },
  {
    title: "Personalization",
    description: "History and settings may change what people see.",
    Icon: PersonalizationIcon,
  },
  {
    title: "Gaps",
    description: "Some features or regions may not be captured.",
    Icon: GapsIcon,
  },
  {
    title: "Sampling",
    description: "A snapshot is one moment, not every moment.",
    Icon: SamplingIcon,
  },
  {
    title: "Recency",
    description: "Older captures may not reflect today\u2019s page.",
    Icon: RecencyIcon,
  },
] as const;

function CapabilityGridIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.5"
        y="2.5"
        width="4.25"
        height="4.25"
        rx="0.8"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="9.25"
        y="2.5"
        width="4.25"
        height="4.25"
        rx="0.8"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="2.5"
        y="9.25"
        width="4.25"
        height="4.25"
        rx="0.8"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="9.25"
        y="9.25"
        width="4.25"
        height="4.25"
        rx="0.8"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

const RELATED_CAPABILITIES = [
  {
    title: "Keyword research",
    description: "Explore query themes, demand and intent.",
    status: "Available" as const,
    image: "/images/serp/5.png",
    imageAlt: "Desk setup with keyword research notes and analytics monitor",
  },
  {
    title: "Rank tracking",
    description: "Monitor positions over time.",
    status: "Coming later" as const,
    image: "/images/serp/6.png",
    imageAlt: "Timeline chart tracking search ranking positions over time",
  },
  {
    title: "AI visibility",
    description: "Brand presence in AI answers. Not the same as rankings.",
    status: "Coming later" as const,
    image: "/images/serp/7.png",
    imageAlt:
      "Analyst inspecting AI search answer visibility interface on a laptop",
  },
  {
    title: "Technical site audits",
    description: "Crawl and indexing readiness.",
    status: "Coming later" as const,
    image: "/images/serp/8.png",
    imageAlt: "Team reviewing technical site audit findings around a desk",
  },
] as const;

function BulbUseCaseIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M5.5 10.5c-.65-.65-1.25-1.5-1.25-2.75a3.75 3.75 0 1 1 7.5 0c0 1.25-.6 2.1-1.25 2.75-.45.45-.75 1-.75 1.5h-3c0-.5-.3-1.05-.75-1.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.25 13.75h3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const EXAMPLE_USES = [
  {
    title: "Content planning",
    description: "See which questions and formats appear for a topic.",
    image: "/images/serp/9.png",
    imageAlt:
      "Planner sketching topic questions and content formats on paper and tablet",
  },
  {
    title: "SEO review",
    description: "Understand which features compete with organic results.",
    image: "/images/serp/10.png",
    imageAlt: "Team reviewing SERP features competing with organic results",
  },
  {
    title: "Market expansion",
    description: "Compare layouts across countries in matched contexts.",
    image: "/images/serp/11.png",
    imageAlt: "Researchers comparing regional search layouts across markets",
  },
  {
    title: "Competitive research",
    description: "See who appears, with the context recorded.",
    image: "/images/serp/12.png",
    imageAlt: "Analysts mapping competitor appearances and SERP context notes",
  },
] as const;

function HumanReviewIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#9EB7B9]"
    >
      <circle
        cx="6.25"
        cy="5.25"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.5 13c0-2 1.75-3.35 3.75-3.35S10 11 10 13"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="m10.75 8.25 1.15 1.15 2.35-2.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NoAutomaticChangesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#9EB7B9]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m4.25 4.25 7.5 7.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SeparatePermissionsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#9EB7B9]"
    >
      <rect
        x="3.5"
        y="7"
        width="9"
        height="6.25"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const RESPONSIBLE_ACTION_PILLARS = [
  {
    title: "Human review",
    description: "A person checks before acting.",
    Icon: HumanReviewIcon,
  },
  {
    title: "No automatic changes",
    description: "Nothing is pushed to your site.",
    Icon: NoAutomaticChangesIcon,
  },
  {
    title: "Separate permissions",
    description: "Connected products need their own approval.",
    Icon: SeparatePermissionsIcon,
  },
] as const;

function ArrowRightSmallIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
    >
      <path
        d="M3.25 8h9.5m0 0L9 4.25M12.75 8 9 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const DATA_TRUST_CARDS = [
  {
    eyebrow: "Data & methodology",
    title: "Data methodology",
    description: "How observations are collected.",
    href: "/data-methodology",
    image: "/images/serp/13.png",
    imageAlt:
      "Analysts reviewing data collection charts and methodology sheets",
  },
  {
    eyebrow: "Data & methodology",
    title: "Source provenance",
    description: "Where data comes from.",
    href: "/source-provenance",
    image: "/images/serp/14.png",
    imageAlt: "Team members reviewing source provenance metrics and charts",
  },
  {
    eyebrow: "Data & methodology",
    title: "Coverage & freshness",
    description: "What\u2019s covered, and how current.",
    href: "/coverage-and-freshness",
    image: "/images/serp/15.png",
    imageAlt:
      "Specialists examining coverage and freshness reports on wall displays",
  },
  {
    eyebrow: "Data & methodology",
    title: "Quality & limitations",
    description: "What the data can\u2019t tell you.",
    href: "/quality-and-limitations",
    image: "/images/serp/16.png",
    imageAlt:
      "Team reviewing quality indicators and analytical limitations on screen",
  },
] as const;

function FaqChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`size-4 shrink-0 text-[#51696B] transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="m3.5 6 4.5 4.5L12.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SERP_FAQ_ITEMS = [
  {
    question: "Can I run a search on this page?",
    answer:
      "No. This page explains the approach. There\u2019s no free tool or live query here.",
  },
  {
    question: "Are the results shown real?",
    answer:
      "Illustrative labels and context rows on this page use placeholders for demonstration; live observations require a recorded capture with timestamp and context.",
  },
  {
    question: "Which search engines and countries are covered?",
    answer:
      "Coverage depends on the configured data source, search surface, country, language, and device context recorded at capture time.",
  },
  {
    question: "How is this different from rank tracking?",
    answer:
      "Rank tracking monitors position movement over time, while SERP analysis focuses on what features, sources, and layout appear for a specific query and context.",
  },
  {
    question:
      "Does seeing a competitor in a feature mean they\u2019ll keep it?",
    answer:
      "No. SERP layouts shift with volatility, personalization, query phrasing, and time, so a snapshot shows one observed state rather than a guarantee.",
  },
  {
    question: "Will this improve my rankings?",
    answer:
      "Observing SERP context helps you make informed decisions, but analysis alone does not change rankings or guarantee placement.",
  },
] as const;

export default function SerpAnalysisSections() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 1. Evidence — Every result needs context */}
      <section
        id="serp-evidence-context"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,470fr)_minmax(0,630fr)] lg:items-center lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Evidence
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Every result needs
                <br />
                context
              </h2>

              <p className="mt-3.5 max-w-[440px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Interpret observations using the search surface, location,
                language, device, collection time and documented limitations.
                Without these, a screenshot can mislead.
              </p>

              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#EEF4F4] shadow-[0_10px_28px_rgba(7,40,44,0.06)]">
                <Image
                  src="/images/serp/3.png"
                  alt="Analyst examining search report charts with a magnifying glass next to a laptop"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_12px_36px_rgba(7,40,44,0.05)] sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#EDF3F3] pb-4">
                <span className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#7A9193]">
                  Observation context
                </span>

                <span className="inline-flex items-center rounded-full border border-[#F3D3C4] bg-[#FDECE5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.06em] text-[#B85435]">
                  Placeholders only
                </span>
              </div>

              <dl className="divide-y divide-[#EDF3F3]">
                {CONTEXT_ROWS.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <dt className="text-[12px] font-medium leading-[17px] text-[#6B8284]">
                      {label}
                    </dt>
                    <dd className="text-[12px] font-bold leading-[17px] text-[#07282C] sm:text-right">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Freshness & caveats — Results may differ by device, location, language, person and time */}
      <section
        id="serp-freshness-caveats"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,635fr)_minmax(0,465fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Freshness &amp; caveats
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Results may differ by device,
                <br />
                location, language, person
                <br />
                and time
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {FRESHNESS_CAVEATS.map(({ title, description, Icon }) => (
                  <article
                    key={title}
                    className="rounded-[14px] border border-[#E3ECEC] bg-white p-4 shadow-[0_3px_12px_rgba(7,40,44,0.03)]"
                  >
                    <Icon />
                    <h3 className="mt-2.5 text-[13px] font-bold leading-[18px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-[16px] text-[#6B8284]">
                      {description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="relative aspect-[465/410] w-full overflow-hidden rounded-[22px] bg-[#0B2D32] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/serp/4.png"
                alt="Team reviewing global search distribution and regional SERP differences"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Related capabilities — How SERP analysis fits with the rest */}
      <section
        id="serp-related-capabilities"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Related capabilities
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                How SERP analysis fits with
                <br />
                the rest
              </h2>
            </div>

            <p className="max-w-[435px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Each capability answers a different question. Links appear only
              when a page is published.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            {RELATED_CAPABILITIES.map(
              ({ title, description, status, image, imageAlt }) => {
                const isAvailable = status === "Available";

                return (
                  <article
                    key={title}
                    className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                      <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center gap-2">
                          <CapabilityGridIcon />
                          <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                            {title}
                          </h3>
                        </div>

                        <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
                          {description}
                        </p>
                      </div>

                      <div className="mt-5">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold leading-[14px] ${
                            isAvailable
                              ? "border border-[#B8E6E1] bg-[#E8F8F6] text-[#0E7A72]"
                              : "border border-[#E3ECEC] bg-[#F3F7F7] text-[#6B8284]"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              },
            )}
          </div>
        </div>
      </section>

      {/* 4. Example uses — Ways teams might use it */}
      <section
        id="serp-example-uses"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Example uses
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Ways teams might use it
              </h2>
            </div>

            <p className="max-w-[435px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Illustrative scenarios. They show how the analysis could inform a
              decision, not results anyone has achieved.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            {EXAMPLE_USES.map(({ title, description, image, imageAlt }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <BulbUseCaseIcon />
                    <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Responsible action — Insight first, people decide */}
      <section
        id="serp-responsible-action"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="rounded-[24px] bg-[#062428] px-6 py-10 text-white shadow-[0_14px_36px_rgba(7,40,44,0.12)] sm:rounded-[28px] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,520fr)_minmax(0,520fr)] lg:gap-12">
              <div>
                <p className="text-[12px] font-semibold leading-[16px] tracking-[0.01em] text-[#7BD5CE]">
                  / Responsible action
                </p>

                <h2 className="mt-2.5 text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[36px] lg:text-[40px]">
                  Insight first, people decide
                </h2>

                <p className="mt-3.5 max-w-[460px] text-[12.5px] leading-[19px] text-[#9EB7B9] sm:text-[13px] sm:leading-[20px]">
                  SERP analysis informs decisions; it doesn&apos;t make them.
                  Nothing is changed on your site, and no action runs in
                  ZoikoVertex or any other system without separate permission
                  and explicit approval.
                </p>
              </div>

              <div className="space-y-3">
                {RESPONSIBLE_ACTION_PILLARS.map(
                  ({ title, description, Icon }) => (
                    <div
                      key={title}
                      className="flex items-start gap-3.5 rounded-[12px] border border-white/10 bg-[#0B2F34] px-4 py-3.5"
                    >
                      <Icon />
                      <div>
                        <h3 className="text-[13px] font-bold leading-[18px] text-white">
                          {title}
                        </h3>
                        <p className="mt-0.5 text-[11.5px] leading-[16px] text-[#8FA9AC]">
                          {description}
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Data & trust — Review the evidence behind it */}
      <section
        id="serp-data-trust"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Data &amp; trust
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Review the evidence behind it
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              How we collect, label and limit the data behind SERP analysis.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            {DATA_TRUST_CARDS.map(
              ({ eyebrow, title, description, href, image, imageAlt }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#0E7A72]">
                        {eyebrow}
                      </p>

                      <h3 className="mt-1.5 text-[15px] font-bold leading-[20px] text-[#07282C]">
                        {title}
                      </h3>

                      <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                        {description}
                      </p>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold leading-[18px] text-[#0E7A72]">
                      <span>Visit</span>
                      <ArrowRightSmallIcon />
                    </div>
                  </div>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 7. SERP analysis questions — Frequently asked */}
      <section
        id="serp-faq"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[780px]">
            <div className="text-center">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / SERP analysis questions
              </p>

              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
                Frequently asked
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
              {SERP_FAQ_ITEMS.map(({ question, answer }, index) => {
                const isOpen = openFaqIndex === index;

                return (
                  <div key={question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[15px] font-bold leading-[22px] text-[#07282C] sm:text-[16px]">
                        {question}
                      </span>
                      <FaqChevronIcon open={isOpen} />
                    </button>

                    {isOpen && (
                      <p className="mt-3 max-w-[700px] pr-6 text-[13px] leading-[20px] text-[#51696B] sm:text-[13.5px]">
                        {answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
