"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function EvidenceNativeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m5.5 8.25 1.65 1.65 3.35-3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EvidenceObservedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#10535A]"
    >
      <circle
        cx="5.5"
        cy="5.5"
        r="2"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle
        cx="10.5"
        cy="10.5"
        r="2"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M7 7 9 9"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EvidenceModelledIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#9B6B14]"
    >
      <path
        d="M9.75 2.5H4.25A1.5 1.5 0 0 0 2.75 4v8A1.5 1.5 0 0 0 4.25 13.5h7.5a1.5 1.5 0 0 0 1.5-1.5V6l-3.5-3.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 7.5h5M5.5 10.25h3"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EvidenceSyntheticIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#B85435]"
    >
      <path
        d="M6.25 2.75h3.5M8 2.75v3.5L4.5 12.25a1 1 0 0 0 .85 1.5h5.3a1 1 0 0 0 .85-1.5L8 6.25"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const EVIDENCE_KINDS = [
  {
    label: "Native",
    badgeStyle: "border-[#B8E6E1] bg-[#E8F8F6] text-[#0E7A72]",
    description:
      "Straight from the provider\u2019s own report, in its own units.",
    Icon: EvidenceNativeIcon,
  },
  {
    label: "Observed",
    badgeStyle: "border-[#C7DCE0] bg-[#EBF3F5] text-[#10535A]",
    description: "Captured by a stated method, with its limits.",
    Icon: EvidenceObservedIcon,
  },
  {
    label: "Modelled",
    badgeStyle: "border-[#EFE0B5] bg-[#FDF6E2] text-[#9B6B14]",
    description: "An estimate with its formula and assumptions shown.",
    Icon: EvidenceModelledIcon,
  },
  {
    label: "Synthetic",
    badgeStyle: "border-[#F3D8CE] bg-[#FDECE5] text-[#B85435]",
    description: "Made up for teaching. Never used in real reports.",
    Icon: EvidenceSyntheticIcon,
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

const MORE_GUIDES = [
  {
    eyebrow: "Content & reporting",
    title: "Content opportunities",
    description: "Find topics worth creating or improving.",
    href: "/content-opportunities",
    image: "/images/explain/12.png",
    imageAlt:
      "Team discussing content strategy in front of a presentation monitor",
  },
  {
    eyebrow: "Content & reporting",
    title: "Reports & governed workflows",
    description: "Reviewed reports with clear approvals.",
    href: "/reports-workflows",
    image: "/images/explain/13.png",
    imageAlt: "Analyst pointing to a printed report chart with a pen",
  },
  {
    eyebrow: "Content & reporting",
    title: "Prioritize content",
    description: "Decide what to work on first.",
    href: "/prioritize-content",
    image: "/images/explain/14.png",
    imageAlt: "Reviewer holding a tablet and report sheet at a wooden desk",
  },
  {
    eyebrow: "Content & reporting",
    title: "Improve internal links",
    description: "Help people and search engines find pages.",
    href: "/improve-internal-links",
    image: "/images/explain/15.png",
    imageAlt: "Analysts inspecting dashboard charts on laptops and a tablet",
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

const VISIBILITY_FAQ_ITEMS = [
  {
    question: "Do fewer clicks mean fewer searches?",
    answer:
      "Not necessarily. Impressions, click-through rate, how results look, demand and tracking can all move differently.",
  },
  {
    question: "Are Search Console clicks the same as website sessions?",
    answer:
      "No. Search Console counts clicks recorded by the search provider, while analytics sessions depend on tags, consent, redirects, and attribution.",
  },
  {
    question: "Why does today look lower than yesterday?",
    answer:
      "Recent days can be incomplete, delayed, or still updating. Check data freshness and label unfinished periods before comparing.",
  },
  {
    question: "Can a Google update explain a ranking drop?",
    answer:
      "Timing overlap alone is only a hypothesis. Compare matching surfaces, queries, and pages alongside other site and tracking events.",
  },
  {
    question: "Should every decline trigger immediate edits?",
    answer:
      "No. Confirm the metric and evidence first; research, monitoring, or doing nothing is often safer than reactive edits.",
  },
  {
    question: "Does ZoiQuest analyze my live site here?",
    answer:
      "This guide explains the methodology and examples; live site checks happen inside your workspace workflows.",
  },
] as const;

export default function ExplainVisibilityOutroSections() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 1. Kinds of evidence — Every number says where it came from (Soft tint #F5F9F9 section) */}
      <section
        id="kinds-of-evidence"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[720px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Kinds of evidence
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[40px]">
              Every number says where it came from
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              These four kinds of evidence are never silently mixed in one
              total.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {EVIDENCE_KINDS.map(({ label, badgeStyle, description, Icon }) => (
              <article
                key={label}
                className="flex flex-col rounded-[16px] border border-[#E3ECEC] bg-white p-5 shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold leading-[14px] ${badgeStyle}`}
                  >
                    <Icon />
                    <span>{label}</span>
                  </span>
                </div>

                <p className="mt-3.5 text-[12px] leading-[18px] text-[#51696B]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Content & reporting — More in this section (White section) */}
      <section
        id="more-in-this-section"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Content &amp; reporting
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              More in this section
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              The other guides in Content &amp; reporting.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {MORE_GUIDES.map(
              ({ eyebrow, title, description, href, image, imageAlt }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#0E7A72]">
                        {eyebrow}
                      </p>
                      <h3 className="mt-1.5 text-[15px] font-bold leading-[20px] text-[#07282C]">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                        {description}
                      </p>
                    </div>

                    <div className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold leading-[16px] text-[#0E7A72]">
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

      {/* 3. Visibility change questions — Frequently asked (Soft tint #F5F9F9 section) */}
      <section
        id="visibility-faq"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[780px]">
            <div className="text-center">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Visibility change questions
              </p>

              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
                Frequently asked
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
              {VISIBILITY_FAQ_ITEMS.map(({ question, answer }, index) => {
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
