"use client";

import React, { useState } from "react";

const OBSERVED_BULLETS = [
  {
    id: "observed-labelled",
    text: "Observed change and inference clearly labelled.",
    href: "#",
  },
  {
    id: "no-invented-causality",
    text: "No invented causality for a movement.",
    href: "#",
  },
  {
    id: "evidence-visible",
    text: "Evidence layers kept visible.",
    href: "#",
  },
] as const;

const SIGNAL_TYPES = [
  {
    id: "demand-direction",
    title: "Demand direction",
    description: "Rising, falling or steady interest — relative.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    id: "topic-cohorts",
    title: "Topic cohorts",
    description: "Groups of related questions and themes.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    ),
  },
  {
    id: "competitive-context",
    title: "Competitive context",
    description: "Scoped, comparable sets — not raw ranks.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="6" cy="18" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <path d="M6 15.5V9a3 3 0 0 1 3-3h6.5" />
      </svg>
    ),
  },
  {
    id: "vocabulary-shifts",
    title: "Vocabulary shifts",
    description: "How audiences describe a category.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <line x1="8" y1="9" x2="16" y2="9" />
        <line x1="8" y1="13" x2="13" y2="13" />
      </svg>
    ),
  },
  {
    id: "ai-answer-presence",
    title: "AI-answer presence",
    description: "Sampled mention and citation, distinct.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2.5" />
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
        <line x1="7.5" y1="7.5" x2="10.2" y2="10.2" />
        <line x1="16.5" y1="7.5" x2="13.8" y2="10.2" />
        <line x1="7.5" y1="16.5" x2="10.2" y2="13.8" />
        <line x1="16.5" y1="16.5" x2="13.8" y2="13.8" />
      </svg>
    ),
  },
  {
    id: "confidence-status",
    title: "Confidence & status",
    description: "Observed, modeled or sparse — labelled.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 18a8 8 0 0 1 16 0" />
        <line x1="12" y1="18" x2="16.5" y2="11.5" />
      </svg>
    ),
  },
] as const;

const SCOPE_DIMENSIONS = [
  {
    id: "country",
    title: "Country",
    description: "The market in scope.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <line x1="3" y1="12" x2="21" y2="12" />
      </svg>
    ),
  },
  {
    id: "language",
    title: "Language",
    description: "Query language, kept separate.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 5h7" />
        <path d="M7.5 5v1.5c0 3.5-2 6-4.5 7.5" />
        <path d="M4.5 9.5c1.5 1.5 3.5 2.5 5.5 3" />
        <path d="M13 19l4.5-10L22 19" />
        <path d="M14.5 16h6" />
      </svg>
    ),
  },
  {
    id: "search-surface",
    title: "Search surface",
    description: "Which surface was observed.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="16.5" y1="16.5" x2="21" y2="21" />
      </svg>
    ),
  },
  {
    id: "topic-entity",
    title: "Topic / entity",
    description: "The subject of the research.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="17 2 21 6 17 10" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <polyline points="7 22 3 18 7 14" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    id: "sampling-period",
    title: "Sampling period",
    description: "The window, disclosed.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    ),
  },
  {
    id: "workspace",
    title: "Workspace",
    description: "Tenant scope — not a market dimension.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
] as const;

const SPARSE_BULLETS = [
  {
    id: "sparse-explicit",
    text: "Sparse and unobserved shown explicitly.",
    href: "#",
  },
  {
    id: "applicability-stated",
    text: "Applicability stated per market and period.",
    href: "#",
  },
  {
    id: "no-thin-sample",
    text: "No thin sample dressed up as a finding.",
    href: "#",
  },
] as const;

const REUSABLE_BULLETS = [
  {
    id: "reviewer-trace",
    text: "Reviewer trace and publication status.",
    href: "#",
  },
  {
    id: "decision-ownership",
    text: "Clear decision ownership on every brief.",
    href: "#",
  },
  {
    id: "rerunnable-method",
    text: "Re-runnable method, not a one-off chart.",
    href: "#",
  },
] as const;

const FAQ_ITEMS = [
  {
    id: "compare-across-markets",
    question: "What can I actually compare across markets?",
    answer:
      'Only comparisons where the cohort, denominator, collection window, rights and known limitations are visible and compatible. When one of those doesn\'t line up, ZoiQuest is designed to show "not comparable" rather than draw a misleading cross-market line.',
  },
  {
    id: "single-market-score",
    question: "Is there a single market score?",
    answer:
      "No. Components stay inspectable behind any summary so confidence, cohort boundaries, and gaps remain visible rather than blended into a single score.",
  },
  {
    id: "explain-competitor-moved",
    question: "Can I explain why a competitor moved?",
    answer:
      "Observed movement and explanatory inference are kept distinct so shifts are reported as observed while any reasoning is marked as inference with its uncertainty.",
  },
  {
    id: "data-is-sparse",
    question: "What happens when data is sparse?",
    answer:
      "Thinly observed markets or windows are shown explicitly as sparse rather than presented as a confident low number, with applicability and coverage states traveling with the view.",
  },
  {
    id: "brief-trusted-reused",
    question: "Can a research brief be trusted and reused?",
    answer:
      "Yes. Briefs include reviewer trace, publication status, decision ownership, and a re-runnable method so analysis can be defended and reused later.",
  },
] as const;

const WHO_ITS_FOR = [
  {
    id: "market-intelligence-analysts",
    title: "Market-intelligence analysts",
    description: "Compare across territories, brands and time.",
    imageSrc: "/images/market/11.png",
    imageAlt: "Market-intelligence analysts",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="6" y1="20" x2="6" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="18" y1="20" x2="18" y2="13" />
      </svg>
    ),
  },
  {
    id: "competitive-intelligence",
    title: "Competitive intelligence",
    description: "Explain movement without inventing cause.",
    imageSrc: "/images/market/12.png",
    imageAlt: "Competitive intelligence",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="17 2 21 6 17 10" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <polyline points="7 22 3 18 7 14" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    id: "regional-analysts",
    title: "Regional analysts",
    description: "See exactly which market and language apply.",
    imageSrc: "/images/market/13.png",
    imageAlt: "Regional analysts",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <line x1="3" y1="12" x2="21" y2="12" />
      </svg>
    ),
  },
  {
    id: "strategy-planning",
    title: "Strategy & planning",
    description: "Reuse briefs with trace and ownership.",
    imageSrc: "/images/market/14.png",
    imageAlt: "Strategy & planning",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
] as const;

function CheckBadgeIcon() {
  return (
    <svg
      className="h-[15px] w-[15px] shrink-0 text-[#00b597]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polyline points="8.5 12.5 11 15 15.8 9.8" />
    </svg>
  );
}

export default function MarketContextContinuation() {
  const [openFaqId, setOpenFaqId] = useState<string>("compare-across-markets");

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? "" : id));
  };

  return (
    <div>
      <section className="w-full bg-[#ffffff] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <a
              href="#"
              className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
            >
              / Keep them apart
            </a>

            <h2 className="mt-3 text-[34px] sm:text-[40px] md:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-[#072b29]">
              Observed change is not an explanation
            </h2>

            <p className="mt-4 text-[13.5px] sm:text-[14px] font-normal leading-[1.6] text-[#627370]">
              You can see that something moved; why it moved is an inference.
              ZoiQuest is designed to label the two distinctly, so a
              competitor&apos;s shift is reported as observed — and any
              reasoning is marked as inference, with its uncertainty.
            </p>

            <ul className="mt-6 space-y-2.5">
              {OBSERVED_BULLETS.map((bullet) => (
                <li key={bullet.id}>
                  <a
                    href={bullet.href}
                    className="inline-flex items-center gap-2.5 text-[12px] sm:text-[12.5px] font-normal leading-[1.45] text-[#657673]"
                  >
                    <CheckBadgeIcon />
                    <span>{bullet.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] overflow-hidden rounded-[12px] bg-[#2a2520]">
              <img
                src="/images/market/8.png"
                alt="Observed change is not an explanation"
                className="aspect-[16/10.5] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f4f8f7] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1140px]">
          <a
            href="#"
            className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
          >
            / Signal types
          </a>

          <h2 className="mt-2.5 text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#072b29]">
            What a market view can show
          </h2>

          <p className="mt-3 max-w-[560px] text-[13.5px] sm:text-[14px] font-normal leading-[1.55] text-[#637471]">
            Where coverage and rights allow — read with their source, period and
            method, and never with invented volumes.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4.5">
            {SIGNAL_TYPES.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="flex flex-col justify-center rounded-[10px] border border-[#dce7e4] bg-[#ffffff] px-5 py-4.5 text-left"
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  <h3 className="text-[13px] font-bold leading-[1.3] text-[#092d2b]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 pl-[23px] text-[11.5px] font-normal leading-[1.45] text-[#6d7e7b]">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#ffffff] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1140px]">
          <a
            href="#"
            className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
          >
            / Scope filters
          </a>

          <h2 className="mt-2.5 text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#072b29]">
            Six dimensions, never conflated
          </h2>

          <p className="mt-3 max-w-[580px] text-[13.5px] sm:text-[14px] font-normal leading-[1.55] text-[#637471]">
            Each is its own filter — and billing country and data residency are
            separate again.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4.5">
            {SCOPE_DIMENSIONS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="flex flex-col justify-center rounded-[10px] border border-[#dce7e4] bg-[#ffffff] px-5 py-4.5 text-left"
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  <h3 className="text-[13px] font-bold leading-[1.3] text-[#092d2b]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 pl-[23px] text-[11.5px] font-normal leading-[1.45] text-[#6d7e7b]">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f4f8f7] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="w-full max-w-[540px] overflow-hidden rounded-[12px] bg-[#2a2721]">
              <img
                src="/images/market/9.png"
                alt="Sparse data is a state — not a zero"
                className="aspect-[16/10.5] h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <a
              href="#"
              className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
            >
              / Honest about gaps
            </a>

            <h2 className="mt-3 text-[34px] sm:text-[40px] md:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-[#072b29]">
              Sparse data is a state — not a zero
            </h2>

            <p className="mt-4 text-[13.5px] sm:text-[14px] font-normal leading-[1.6] text-[#627370]">
              When a market or window is thinly observed, that&apos;s shown as
              sparse — not quietly reported as a confident low number.
              Applicability and coverage states travel with the view.
            </p>

            <ul className="mt-6 space-y-2.5">
              {SPARSE_BULLETS.map((bullet) => (
                <li key={bullet.id}>
                  <a
                    href={bullet.href}
                    className="inline-flex items-center gap-2.5 text-[12px] sm:text-[12.5px] font-normal leading-[1.45] text-[#657673]"
                  >
                    <CheckBadgeIcon />
                    <span>{bullet.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#ffffff] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <a
              href="#"
              className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
            >
              / Reusable research
            </a>

            <h2 className="mt-3 text-[34px] sm:text-[40px] md:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-[#072b29]">
              A brief you can trust and reuse
            </h2>

            <p className="mt-4 text-[13.5px] sm:text-[14px] font-normal leading-[1.6] text-[#627370]">
              Analysis is only valuable if someone can trust it later. ZoiQuest
              is designed around a reviewer trace, publication status and clear
              decision ownership so a brief can be re-run and defended, not just
              filed.
            </p>

            <ul className="mt-6 space-y-2.5">
              {REUSABLE_BULLETS.map((bullet) => (
                <li key={bullet.id}>
                  <a
                    href={bullet.href}
                    className="inline-flex items-center gap-2.5 text-[12px] sm:text-[12.5px] font-normal leading-[1.45] text-[#657673]"
                  >
                    <CheckBadgeIcon />
                    <span>{bullet.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] overflow-hidden rounded-[12px] bg-[#2a3342]">
              <img
                src="/images/market/10.png"
                alt="A brief you can trust and reuse"
                className="aspect-[16/10.5] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#ffffff] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto w-full max-w-[780px]">
          <div className="text-center">
            <a
              href="#"
              className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
            >
              / Questions, answered plainly
            </a>

            <h2 className="mt-2.5 text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#072b29]">
              For market analysts — FAQ
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#e6efec] border-b border-[#e6efec]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[13.5px] sm:text-[14px] font-bold leading-[1.4] text-[#092d2b]">
                      {item.question}
                    </span>
                    <svg
                      className="h-[15px] w-[15px] shrink-0 text-[#4c6360]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <polyline points="18 15 12 9 6 15" />
                      ) : (
                        <polyline points="6 9 12 15 18 9" />
                      )}
                    </svg>
                  </button>

                  {isOpen && (
                    <p className="mt-3 pr-6 text-[12px] sm:text-[12.5px] font-normal leading-[1.6] text-[#697a77]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f4f8f7] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1140px]">
          <a
            href="#"
            className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
          >
            / Who it&apos;s for
          </a>

          <h2 className="mt-2.5 text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#072b29]">
            The people who defend the numbers
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {WHO_ITS_FOR.map((card) => (
              <a
                key={card.id}
                href={card.href}
                className="flex flex-col overflow-hidden rounded-[12px] border border-[#e3ece9] bg-[#ffffff] text-left"
              >
                <div className="relative w-full overflow-hidden bg-[#dce6e3]">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    className="aspect-[16/10] h-auto w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 flex h-[28px] w-[28px] items-center justify-center rounded-[7px] bg-[#ffffff] shadow-xs">
                    {card.icon}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-[13.5px] font-bold leading-[1.35] text-[#092d2b]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[11.5px] font-normal leading-[1.45] text-[#6d7e7b]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
