"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function EmptyNewsIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4 3.5h9a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 15V3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 7.5H16a1 1 0 0 1 1 1V15a1.5 1.5 0 0 1-1.5 1.5H13M6.75 7h4.5M6.75 10h4.5M6.75 13h2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AnnouncementMegaphoneIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 6.75v2.5h2l4.5 3V3.75l-4.5 3h-2Zm9-1.25a3.5 3.5 0 0 1 0 5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DocsChangeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4 2.5h5.5L12.5 5.5v8A1 1 0 0 1 11.5 14.5h-7.5A1 1 0 0 1 3 13.5v-10a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 8.5h5M5.5 11h3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IncidentWarningIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#B85435]"
    >
      <path
        d="M8 2.5 14 13H2L8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M8 6.25v3M8 11h.01"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RankingUpdateIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#9B7214]"
    >
      <path
        d="M3 4.5h1.5M7 4.5h6M3 8h1.5M7 8h6M3 11.5h1.5M7 11.5h6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VerifiedObservationIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#334E52]"
    >
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

const UPDATE_TYPES = [
  {
    label: "Announcement",
    description: "A provider says something new is coming or has launched.",
    pillClass: "bg-[#DDF5F2] text-[#0C5E58]",
    Icon: AnnouncementMegaphoneIcon,
  },
  {
    label: "Documentation change",
    description: "Official guidance was reworded or added.",
    pillClass: "bg-[#DDF5F2] text-[#0C5E58]",
    Icon: DocsChangeIcon,
  },
  {
    label: "Incident",
    description: "An outage or bug, not a change to how ranking works.",
    pillClass: "bg-[#FDECE5] text-[#A8472B]",
    Icon: IncidentWarningIcon,
  },
  {
    label: "Ranking update",
    description: "An officially confirmed change to ranking systems.",
    pillClass: "bg-[#FBF1D3] text-[#8E6710]",
    Icon: RankingUpdateIcon,
  },
  {
    label: "Verified observation",
    description: "Something we checked ourselves, with our method shown.",
    pillClass: "bg-[#E6EFEF] text-[#233D40]",
    Icon: VerifiedObservationIcon,
  },
] as const;

function DateHornIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 7v2h2l4 2.75V4.25L4.5 7h-2Zm9-1.25a3.25 3.25 0 0 1 0 4.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DatePublishedDocIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="3"
        y="2.5"
        width="10"
        height="11"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.5 6h5M5.5 8.5h5M5.5 11h3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DateEffectiveCalendarIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.5"
        y="3.25"
        width="11"
        height="10.25"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.5 6.5h11M5.5 2v2.25M10.5 2v2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DateRollingSparkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25v2.25M8 11.5v2.25M2.25 8h2.25M11.5 8h2.25M3.95 3.95l1.6 1.6M10.45 10.45l1.6 1.6M12.05 3.95l-1.6 1.6M5.55 10.45l-1.6 1.6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DateObservedEyeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#CBE3E4]"
    >
      <path
        d="M1.75 8s2.25-4 6.25-4 6.25 4 6.25 4-2.25 4-6.25 4-6.25-4-6.25-4Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

const FIVE_DATES = [
  {
    step: "01",
    title: "Announced",
    description: "When the provider said it.",
    highlighted: false,
    Icon: DateHornIcon,
  },
  {
    step: "02",
    title: "Published",
    description: "When we posted the update.",
    highlighted: false,
    Icon: DatePublishedDocIcon,
  },
  {
    step: "03",
    title: "Effective",
    description: "When it starts to apply.",
    highlighted: false,
    Icon: DateEffectiveCalendarIcon,
  },
  {
    step: "04",
    title: "Rolling out",
    description: "Start, and end if stated.",
    highlighted: false,
    Icon: DateRollingSparkIcon,
  },
  {
    step: "05",
    title: "Observed",
    description: "When we checked it ourselves.",
    highlighted: true,
    Icon: DateObservedEyeIcon,
  },
] as const;

function SourceCheckCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m5.75 8.15 1.5 1.5 3-3.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CorroborationStackIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="5"
        y="2.5"
        width="8"
        height="8"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3 5.5v6.5a1.5 1.5 0 0 0 1.5 1.5H11"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReportingSheetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="3"
        y="2.5"
        width="10"
        height="11"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.5 6h5M5.5 8.5h5M5.5 11h2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PRIMARY_SOURCES = [
  {
    title: "1 \u00b7 Provider\u2019s own source",
    description:
      "Blogs, docs, status dashboards and help pages. Always linked.",
    image: "/images/search/3.png",
    imageAlt:
      "Laptop on a desk displaying official provider documentation and announcements",
    Icon: SourceCheckCircleIcon,
  },
  {
    title: "2 \u00b7 Corroboration",
    description: "Other official records that confirm the details.",
    image: "/images/search/4.png",
    imageAlt:
      "Researchers cross-checking official records on a laptop in an office",
    Icon: CorroborationStackIcon,
  },
  {
    title: "3 \u00b7 Reporting",
    description:
      "News coverage, used only for context, never as the sole source.",
    image: "/images/search/5.png",
    imageAlt:
      "Editorial team reviewing secondary reporting notes alongside a laptop",
    Icon: ReportingSheetIcon,
  },
] as const;

function StreamSearchIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="7.25"
        cy="7.25"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m10.75 10.75 2.75 2.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StreamTilesIcon() {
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
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <rect
        x="9.25"
        y="2.5"
        width="4.25"
        height="4.25"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <rect
        x="2.5"
        y="9.25"
        width="4.25"
        height="4.25"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <rect
        x="9.25"
        y="9.25"
        width="4.25"
        height="4.25"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function StreamSparkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.5v2.25M8 11.25v2.25M2.5 8h2.25M11.25 8h2.25M4.1 4.1l1.5 1.5M10.4 10.4l1.5 1.5M11.9 4.1l-1.5 1.5M5.6 10.4l-1.5 1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StreamShareIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="4" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="12" cy="4" r="1.75" stroke="currentColor" strokeWidth="1.3" />
      <circle
        cx="12"
        cy="12"
        r="1.75"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="m5.6 7.2 4.8-2.4M5.6 8.8l4.8 2.4"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

const PROVIDER_STREAMS = [
  {
    groupTitle: "Google",
    image: "/images/search/6.png",
    imageAlt: "Google",
    Icon: StreamSearchIcon,
    items: [
      { id: "U01", label: "Core ranking updates" },
      { id: "U02", label: "Search incidents" },
      { id: "U03", label: "Search Central docs changes" },
      { id: "U04", label: "AI Overviews and AI Mode" },
      { id: "U05", label: "Search Console features" },
      { id: "U06", label: "Crawling and indexing controls" },
      { id: "U07", label: "Structured data" },
    ],
  },
  {
    groupTitle: "Microsoft",
    image: "/images/search/7.png",
    imageAlt: "Microsoft",
    Icon: StreamTilesIcon,
    items: [
      { id: "U08", label: "Bing ranking and technical guidance" },
      { id: "U09", label: "Bing AI Performance reports" },
      { id: "U10", label: "Copilot search features" },
    ],
  },
  {
    groupTitle: "OpenAI",
    image: "/images/search/8.png",
    imageAlt: "OpenAI",
    Icon: StreamSparkIcon,
    items: [
      {
        id: "U11",
        label: "Search crawlers (OAI-SearchBot, GPTBot, ChatGPT-User)",
      },
      { id: "U12", label: "ChatGPT search availability" },
    ],
  },
  {
    groupTitle: "Across providers",
    image: "/images/search/9.png",
    imageAlt:
      "Two colleagues reviewing cross-provider search update notes outdoors",
    Icon: StreamShareIcon,
    items: [
      { id: "U13", label: "Citation reporting" },
      { id: "U14", label: "Content policy changes" },
      { id: "U15", label: "Image and video search" },
      { id: "U16", label: "Method changes across providers" },
    ],
  },
] as const;

const SPECIMEN_DATES = [
  { label: "Announced", value: "[DATE]", muted: false },
  { label: "Rollout started", value: "[DATE]", muted: false },
  { label: "Rollout ended", value: "Unknown", muted: true },
  { label: "Last checked", value: "[DATE, TIME, TZ]", muted: false },
] as const;

const ROLLOUT_STATUSES = [
  {
    title: "Preview",
    description: "Limited testing; may change or be withdrawn.",
  },
  {
    title: "Rolling out",
    description: "Reaching some users or regions, not all.",
  },
  {
    title: "Available in [REGIONS]",
    description: "Only where the provider says.",
  },
  { title: "Complete", description: "Only when the provider confirms it." },
  { title: "Unknown", description: "The provider hasn\u2019t said." },
] as const;

const ACTING_ON_UPDATES = [
  {
    title: "Don\u2019t rush to fix",
    description:
      "Rankings move during rollouts. Wait, then look at your own data.",
    image: "/images/search/12.png",
    imageAlt: "Reviewer annotating rollout notes beside a laptop",
  },
  {
    title: "Test before you change",
    description:
      "Try crawler or index changes on a small part of the site first.",
    image: "/images/search/13.png",
    imageAlt: "Engineers testing indexing changes on a sample page",
  },
  {
    title: "Keep it reversible",
    description: "Know how to roll back before you change anything.",
    image: "/images/search/14.png",
    imageAlt:
      "Specialist reviewing rollback documentation before deploying changes",
  },
] as const;

const REVISION_HISTORY = [
  {
    revision: "Revision 2",
    note: "Corrected rollout start date after the provider updated its dashboard.",
    date: "06/12/2026",
  },
  {
    revision: "Revision 1",
    note: "First published.",
    date: "18/11/2026",
  },
] as const;

const VERIFY_STEPS = [
  {
    step: "01",
    title: "Spotted",
    description: "A possible change is logged.",
    highlighted: false,
  },
  {
    step: "02",
    title: "Fact-checked",
    description: "Against the official source.",
    highlighted: false,
  },
  {
    step: "03",
    title: "Approved",
    description: "By a second editor.",
    highlighted: false,
  },
  {
    step: "04",
    title: "Published",
    description: "With sources and exact dates.",
    highlighted: false,
  },
  {
    step: "05",
    title: "Re-checked",
    description: "When the source changes.",
    highlighted: true,
  },
] as const;

const KEEP_UP_TO_DATE_CARDS = [
  {
    eyebrow: "Get help",
    title: "Release notes",
    description: "Changes to ZoiQuest itself.",
    href: "/release-notes",
    image: "/images/search/15.png",
    imageAlt: "Notebook with sticky notes tracking release updates",
  },
  {
    eyebrow: "Research & insights",
    title: "Research benchmarks",
    description: "Methods-first studies on search and AI.",
    href: "/research-benchmarks",
    image: "/images/search/16.png",
    imageAlt: "Researchers comparing benchmark data on a laptop",
  },
  {
    eyebrow: "Learn the fundamentals",
    title: "AEO guide",
    description: "How answer engines choose what to quote.",
    href: "/aeo-guide",
    image: "/images/search/17.png",
    imageAlt: "Team discussing answer engine citation charts in a meeting",
  },
  {
    eyebrow: "Learn the fundamentals",
    title: "AI search glossary",
    description: "Plain definitions of every term.",
    href: "/ai-search-glossary",
    image: "/images/search/18.png",
    imageAlt: "Analyst reading AI search glossary definitions on a laptop",
  },
] as const;

const SEARCH_UPDATES_FAQ = [
  {
    question: "Is this the same as ZoiQuest release notes?",
    answer:
      "No. This page covers changes made by search engines and AI providers. Changes to ZoiQuest itself are in Release notes.",
  },
  {
    question: "Why are there no updates yet?",
    answer:
      "We only publish an update after a person verifies it against the provider\u2019s primary source, rather than filling the feed with unverified or synthetic entries.",
  },
  {
    question: "Can I get alerts by email or RSS?",
    answer:
      "Alerting and feed delivery details are listed alongside published updates once the feed goes live.",
  },
  {
    question: "Will you tell me how an update affected my site?",
    answer:
      "No. Updates quote what the provider stated and document observed facts; assessing impact on your site requires checking your own data.",
  },
  {
    question: "Do you cover every provider?",
    answer:
      "We start with planned streams across Google, Microsoft, OpenAI, and cross-provider topics, and only mark a stream active when verified coverage is in place.",
  },
  {
    question: "What if you get something wrong?",
    answer:
      "Significant corrections are recorded openly in revision history with dates and notes explaining what changed.",
  },
] as const;

function FaqChevron({ open }: { open: boolean }) {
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

function ArrowRightIcon() {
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

export default function SearchAiUpdatesSections() {
  const [providerFilter, setProviderFilter] = useState("all");
  const [productFilter, setProductFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 1. Latest updates — No updates yet, and no filler */}
      <section
        id="latest-updates"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Latest updates
              </span>
              <span className="mt-2 block">No updates yet, and no filler</span>
            </h2>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              We&apos;ll only post an update once a person has checked it
              against the provider&apos;s own source. No sample cards or made-up
              dates in the meantime.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="filter-provider"
                className="block text-[11px] font-bold leading-[16px] text-[#07282C]"
              >
                Provider
              </label>
              <select
                id="filter-provider"
                value={providerFilter}
                onChange={(e) => setProviderFilter(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E3ECEC] bg-[#F8FBFB] px-3.5 text-[12px] text-[#6B8284] focus:border-[#0E7A72] focus:outline-none"
              >
                <option value="all">All providers</option>
                <option value="google">Google</option>
                <option value="microsoft">Microsoft</option>
                <option value="openai">OpenAI</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-product"
                className="block text-[11px] font-bold leading-[16px] text-[#07282C]"
              >
                Product
              </label>
              <select
                id="filter-product"
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E3ECEC] bg-[#F8FBFB] px-3.5 text-[12px] text-[#6B8284] focus:border-[#0E7A72] focus:outline-none"
              >
                <option value="all">All products</option>
                <option value="search">Search</option>
                <option value="ai-search">AI search</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-type"
                className="block text-[11px] font-bold leading-[16px] text-[#07282C]"
              >
                Update type
              </label>
              <select
                id="filter-type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E3ECEC] bg-[#F8FBFB] px-3.5 text-[12px] text-[#6B8284] focus:border-[#0E7A72] focus:outline-none"
              >
                <option value="all">All types</option>
                <option value="announcement">Announcement</option>
                <option value="documentation">Documentation change</option>
                <option value="incident">Incident</option>
                <option value="ranking">Ranking update</option>
                <option value="observation">Verified observation</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-date"
                className="block text-[11px] font-bold leading-[16px] text-[#07282C]"
              >
                Date
              </label>
              <select
                id="filter-date"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-[10px] border border-[#E3ECEC] bg-[#F8FBFB] px-3.5 text-[12px] text-[#6B8284] focus:border-[#0E7A72] focus:outline-none"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,730fr)_minmax(0,370fr)]">
            <div className="flex min-h-[248px] flex-col items-center justify-center rounded-[18px] border border-[#E3ECEC] bg-[#F7FBFA] px-6 py-10 text-center">
              <span className="inline-flex size-10 items-center justify-center rounded-[10px] border border-[#E3ECEC] bg-white">
                <EmptyNewsIcon />
              </span>

              <h3 className="mt-3.5 text-[15px] font-bold leading-[20px] text-[#07282C]">
                No verified updates published yet
              </h3>

              <p className="mt-1.5 max-w-[420px] text-[12px] leading-[18px] text-[#6B8284]">
                For the latest, go to each provider&apos;s official source
                directly. We&apos;ll link to them from every update we publish.
              </p>

              <Link
                href="#how-we-verify"
                className="mt-4 inline-flex h-[34px] items-center justify-center rounded-full border border-[#D4E6E5] bg-white px-4 text-[11.5px] font-semibold leading-[16px] text-[#0E7A72] transition-colors hover:bg-[#EAF5F4]"
              >
                How we verify updates
              </Link>
            </div>

            <div className="relative min-h-[248px] w-full overflow-hidden rounded-[18px] bg-[#0B2D32] shadow-[0_10px_28px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/search/2.png"
                alt="Analyst working on laptops in front of an AI research display"
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Update types — Five kinds of update, never mixed up */}
      <section
        id="update-types"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Update types
              </span>
              <span className="mt-2 block">
                Five kinds of update, never
                <br />
                mixed up
              </span>
            </h2>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#9EB7B9] sm:text-[14.5px] sm:leading-[22px]">
              A headline never implies a different kind of event. An outage
              isn&apos;t an algorithm change, and a docs edit isn&apos;t a
              ranking update.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-5">
            {UPDATE_TYPES.map(({ label, description, pillClass, Icon }) => (
              <article
                key={label}
                className="flex min-h-[162px] flex-col rounded-[16px] border border-white/10 bg-[#0B2E33] p-5"
              >
                <span
                  className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold leading-[14px] ${pillClass}`}
                >
                  <Icon />
                  <span>{label}</span>
                </span>

                <p className="mt-4 text-[12px] leading-[18px] text-[#9EB7B9]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Five dates, kept separate — "When" has five answers */}
      <section
        id="five-dates"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Five dates, kept separate
              </span>
              <span className="mt-2 block">
                &ldquo;When&rdquo; has five answers
              </span>
            </h2>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Every update shows each date on its own. If a date is unknown, it
              says &ldquo;unknown&rdquo;, never today&apos;s date and never
              &ldquo;complete&rdquo;.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-5">
            {FIVE_DATES.map(
              ({ step, title, description, highlighted, Icon }) => (
                <article
                  key={step}
                  className={`flex min-h-[168px] flex-col justify-between rounded-[16px] p-5 ${
                    highlighted
                      ? "border border-[#0B4A50] bg-[#0B4A50] text-white shadow-[0_12px_28px_rgba(7,40,44,0.18)]"
                      : "border border-[#E3ECEC] bg-white text-[#07282C] shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex size-8 items-center justify-center rounded-[8px] ${
                          highlighted ? "bg-white/15" : "bg-[#EAF5F4]"
                        }`}
                      >
                        <Icon />
                      </span>

                      <span
                        className={`font-mono text-[11px] font-semibold leading-[14px] ${
                          highlighted ? "text-[#A7D8D9]" : "text-[#0E7A72]"
                        }`}
                      >
                        {step}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 text-[14.5px] font-bold leading-[19px] ${
                        highlighted ? "text-white" : "text-[#07282C]"
                      }`}
                    >
                      {title}
                    </h3>
                  </div>

                  <p
                    className={`mt-3 text-[12px] leading-[17px] ${
                      highlighted ? "text-[#CBE3E4]" : "text-[#51696B]"
                    }`}
                  >
                    {description}
                  </p>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 4. Where updates come from — Primary sources first, always */}
      <section
        id="primary-sources"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Where updates come from
              </span>
              <span className="mt-2 block">Primary sources first, always</span>
            </h2>

            <p className="mx-auto mt-3 max-w-[540px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              If the provider&apos;s own record is missing or contradicts other
              reports, the update says so plainly.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
            {PRIMARY_SOURCES.map(
              ({ title, description, image, imageAlt, Icon }) => (
                <article
                  key={title}
                  className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2">
                      <Icon />
                      <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 5. Topics we plan to cover — Sixteen update streams across providers */}
      <section
        id="update-streams"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Topics we plan to cover
              </span>
              <span className="mt-2 block">
                Sixteen update streams
                <br />
                across providers
              </span>
            </h2>

            <p className="max-w-[435px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Planned categories, not a claim that we&apos;re monitoring them
              now. Every entry will be checked by a person first.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-2">
            {PROVIDER_STREAMS.map((group) => (
              <article
                key={group.groupTitle}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[25/9] w-full overflow-hidden bg-[#EEF4F4]">
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2">
                    <group.Icon />
                    <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                      {group.groupTitle}
                    </h3>
                  </div>

                  <ul className="mt-4 divide-y divide-[#EEF3F3] border-t border-[#EEF3F3]">
                    {group.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="shrink-0 font-mono text-[10.5px] font-semibold leading-[14px] text-[#0E7A72]">
                            {item.id}
                          </span>
                          <span className="text-[12px] font-medium leading-[17px] text-[#334E52]">
                            {item.label}
                          </span>
                        </div>

                        <span className="shrink-0 rounded-full border border-[#E3ECEC] bg-[#F5F8F8] px-2.5 py-0.5 text-[10px] font-medium leading-[14px] text-[#6B8284]">
                          Planned
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Inside an update — What changed, where it's from, what to do */}
      <section
        id="inside-an-update"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,465fr)_minmax(0,635fr)] lg:items-center lg:gap-12">
            <div className="flex flex-col items-start">
              <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Inside an update
                </span>
                <span className="mt-2 block">
                  What changed, where
                  <br />
                  it&apos;s from, what to do
                </span>
              </h2>

              <p className="mt-3.5 max-w-[440px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Each update quotes only what the provider said about who&apos;s
                affected. It never claims to know how your site was affected.
              </p>

              <ul className="mt-5 space-y-2.5 text-[12.5px] font-medium leading-[18px] text-[#4A6366]">
                <li className="flex items-center gap-2.5">
                  <span className="size-1.5 rounded-full bg-[#0E7A72]" />
                  <span>A link to the exact official source</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="size-1.5 rounded-full bg-[#0E7A72]" />
                  <span>Who checked it, and when</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="size-1.5 rounded-full bg-[#0E7A72]" />
                  <span>A full, dated correction history</span>
                </li>
              </ul>

              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#EEF4F4] shadow-[0_10px_28px_rgba(7,40,44,0.06)]">
                <Image
                  src="/images/search/10.png"
                  alt="Stack of indexed briefing documents with colorful clips beside a laptop"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_12px_36px_rgba(7,40,44,0.05)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#FBF1D3] px-2.5 py-0.5 text-[10px] font-bold leading-[14px] text-[#8E6710]">
                    Ranking update
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#EAF2F3] px-2.5 py-0.5 text-[10px] font-semibold leading-[14px] text-[#334E52]">
                    Google Search
                  </span>
                </div>

                <span className="inline-flex items-center rounded-full border border-[#F3D3C4] bg-[#FDECE5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.06em] text-[#B85435]">
                  Specimen
                </span>
              </div>

              <h3 className="mt-4 text-[18px] font-extrabold leading-[24px] tracking-[-0.02em] text-[#07282C] sm:text-[20px]">
                [Provider] confirms [update name]
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SPECIMEN_DATES.map(({ label, value, muted }) => (
                  <div
                    key={label}
                    className="rounded-[10px] border border-[#EDF3F3] bg-[#F8FBFB] px-3 py-2.5"
                  >
                    <p className="text-[10px] font-medium leading-[14px] text-[#7A9193]">
                      {label}
                    </p>
                    <p
                      className={`mt-1 font-mono text-[11px] font-bold leading-[15px] ${
                        muted ? "text-[#9B7214]" : "text-[#07282C]"
                      }`}
                    >
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[12px] leading-[18px] text-[#334E52]">
                <strong className="font-bold text-[#07282C]">
                  Who&apos;s affected (as the provider states):
                </strong>{" "}
                [SCOPE FROM ANNOUNCEMENT, OR &ldquo;NOT STATED&rdquo;]
              </p>

              <div className="mt-4 rounded-[12px] border border-[#C7ECE7] bg-[#EBF8F6] px-4 py-3 text-[12px] leading-[18px] text-[#0C5E58]">
                <strong className="font-bold text-[#07282C]">
                  Safe next step:
                </strong>{" "}
                wait for the rollout to finish, then compare your own data
                before changing anything.
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF3F3] pt-4 text-[11px]">
                <span className="font-semibold text-[#0E7A72]">
                  Official source: [PROVIDER STATUS PAGE]
                </span>
                <span className="text-[#7A9193]">Checked by [EDITOR ROLE]</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Rollout status — "Launched" doesn't mean "you have it" */}
      <section
        id="rollout-status"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,635fr)_minmax(0,465fr)] lg:gap-12">
            <div>
              <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Rollout status
                </span>
                <span className="mt-2 block">
                  &ldquo;Launched&rdquo; doesn&apos;t mean
                  <br />
                  &ldquo;you have it&rdquo;
                </span>
              </h2>

              <p className="mt-3.5 max-w-[540px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Features often reach some accounts, countries or languages
                before others. Each update uses the provider&apos;s own rollout
                label and notes that your account may differ.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {ROLLOUT_STATUSES.map(({ title, description }) => (
                  <article
                    key={title}
                    className="rounded-[14px] border border-[#E3ECEC] bg-white p-4 shadow-[0_3px_12px_rgba(7,40,44,0.03)]"
                  >
                    <h3 className="text-[13px] font-bold leading-[18px] text-[#07282C]">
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
                src="/images/search/11.png"
                alt="Editor reviewing printed rollout documentation next to a laptop"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Acting on updates — Calm, careful and reversible */}
      <section
        id="acting-on-updates"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Acting on updates
              </span>
              <span className="mt-2 block">Calm, careful and reversible</span>
            </h2>

            <p className="max-w-[435px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Guidance that touches crawling or indexing always lists what to
              check first and how to undo it.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-10 lg:gap-6">
            {ACTING_ON_UPDATES.map(
              ({ title, description, image, imageAlt }) => (
                <article
                  key={title}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#062428] text-white shadow-[0_8px_24px_rgba(7,40,44,0.08)]"
                >
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062428]/95 via-[#062428]/45 to-transparent"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-end p-5">
                    <h3 className="text-[15px] font-bold leading-[20px] text-white">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-[18px] text-[#CBE3E4]">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 9. Corrections — Every significant fix is shown */}
      <section
        id="corrections"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Corrections
              </span>
              <span className="mt-2 block">Every significant fix is shown</span>
            </h2>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#9EB7B9] sm:text-[14.5px] sm:leading-[22px]">
              If a provider changes its own page, we re-check our update.
              Anything significant gets a visible, dated note, never a quiet
              edit.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-[minmax(0,690fr)_minmax(0,410fr)]">
            <div className="rounded-[16px] border border-white/10 bg-[#0B2E33] p-6">
              <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#7A9193]">
                Revision history &middot; specimen
              </p>

              <div className="mt-4 divide-y divide-white/10">
                {REVISION_HISTORY.map(({ revision, note, date }) => (
                  <div
                    key={revision}
                    className="flex flex-col gap-1.5 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                      <span className="shrink-0 text-[12px] font-bold leading-[17px] text-white">
                        {revision}
                      </span>
                      <span className="text-[12px] leading-[17px] text-[#9EB7B9]">
                        {note}
                      </span>
                    </div>

                    <span className="shrink-0 font-mono text-[11px] leading-[16px] text-[#7A9193]">
                      {date}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3.5">
              <div className="rounded-[14px] border border-white/10 bg-[#0B2E33] p-4">
                <h3 className="text-[13px] font-bold leading-[18px] text-white">
                  What changed
                </h3>
                <p className="mt-1 text-[11.5px] leading-[17px] text-[#8FA9AC]">
                  The old and new facts, side by side.
                </p>
              </div>

              <div className="rounded-[14px] border border-white/10 bg-[#0B2E33] p-4">
                <h3 className="text-[13px] font-bold leading-[18px] text-white">
                  Unpublished items
                </h3>
                <p className="mt-1 text-[11.5px] leading-[17px] text-[#8FA9AC]">
                  Leave a notice explaining why.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. How we verify — A person checks every update */}
      <section
        id="how-we-verify"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / How we verify
              </span>
              <span className="mt-2 block">A person checks every update</span>
            </h2>

            <p className="mx-auto mt-3 max-w-[540px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Nothing is published straight from a feed. Each update is
              fact-checked and approved by someone other than its writer.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-5">
            {VERIFY_STEPS.map(({ step, title, description, highlighted }) => (
              <article
                key={step}
                className={`flex min-h-[168px] flex-col justify-between rounded-[16px] p-5 ${
                  highlighted
                    ? "border border-[#0B4A50] bg-[#0B4A50] text-white shadow-[0_12px_28px_rgba(7,40,44,0.18)]"
                    : "border border-[#E3ECEC] bg-white text-[#07282C] shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex size-8 items-center justify-center rounded-[8px] font-mono text-[11px] font-bold ${
                        highlighted
                          ? "bg-white/15 text-[#CBE3E4]"
                          : "bg-[#EAF5F4] text-[#0E7A72]"
                      }`}
                    >
                      {step}
                    </span>

                    <span
                      className={`font-mono text-[11px] font-semibold leading-[14px] ${
                        highlighted ? "text-[#A7D8D9]" : "text-[#0E7A72]"
                      }`}
                    >
                      {step}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-[14.5px] font-bold leading-[19px] ${
                      highlighted ? "text-white" : "text-[#07282C]"
                    }`}
                  >
                    {title}
                  </h3>
                </div>

                <p
                  className={`mt-3 text-[12px] leading-[17px] ${
                    highlighted ? "text-[#CBE3E4]" : "text-[#51696B]"
                  }`}
                >
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Related — Keep up to date */}
      <section
        id="keep-up-to-date"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <h2 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Related
              </span>
              <span className="mt-2 block">Keep up to date</span>
            </h2>

            <p className="mt-3 text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Our own product changes, research and guides.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            {KEEP_UP_TO_DATE_CARDS.map(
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
                      <ArrowRightIcon />
                    </div>
                  </div>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 12. About updates — Frequently asked */}
      <section
        id="search-updates-faq"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[780px]">
            <div className="text-center">
              <h2 className="text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
                <span className="block text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / About updates
                </span>
                <span className="mt-2 block">Frequently asked</span>
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
              {SEARCH_UPDATES_FAQ.map(({ question, answer }, index) => {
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
                      <FaqChevron open={isOpen} />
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
