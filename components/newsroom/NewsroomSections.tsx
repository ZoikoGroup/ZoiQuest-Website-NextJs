"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FILTER_SELECTS = [
  { label: "Category", value: "All categories" },
  { label: "Year", value: "All years" },
] as const;

function EmptyNewsIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4 3.5h9.5a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 0 1.5 1.5H5.5A2.5 2.5 0 0 1 3 14V4.5a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M15 8h2v6.5a1.5 1.5 0 0 1-1.5 1.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M6 7h4.5M6 10h6M6 13h4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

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

function CategoryCompanyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.75 13.25V4.5a1 1 0 0 1 1-1h4.5v9.75M8.25 6.75h4a1 1 0 0 1 1 1v5.5M5.25 6.25h1M5.25 8.75h1M10.25 9.25h1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CategoryProductIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m8 2.5 5 2.75v5.5L8 13.5l-5-2.75v-5.5L8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m3 5.25 5 2.75 5-2.75M8 8v5.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CategoryPartnershipsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 13 4.5v4.25c0 2.9-2.1 5.1-5 5.75-2.9-.65-5-2.85-5-5.75V4.5L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m5.75 8.25 1.5 1.5 3-3.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CategoryResearchIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M6.25 2.75h3.5M8 2.75v3.5M5.5 6.25l-2.5 5.25a1 1 0 0 0 .9 1.5h8.2a1 1 0 0 0 .9-1.5L10.5 6.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CategoryTrustIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 13 4.5v4.25c0 2.9-2.1 5.1-5 5.75-2.9-.65-5-2.85-5-5.75V4.5L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m6.25 8.25 1.15 1.15 2.45-2.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CategoryEventsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.75"
        y="3.5"
        width="10.5"
        height="9.75"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.75 6.75h10.5M5.5 2.25v2.25M10.5 2.25v2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const NEWS_CATEGORIES = [
  {
    title: "Company",
    description: "Leadership, offices and milestones.",
    image: "/images/newsroom/5.png",
    imageAlt: "Modern office floor with rows of workstations and monitors",
    Icon: CategoryCompanyIcon,
  },
  {
    title: "Product",
    description: "Major launches. Smaller changes go in Release notes.",
    image: "/images/newsroom/6.png",
    imageAlt: "Speakers interviewed on stage during a product announcement",
    Icon: CategoryProductIcon,
  },
  {
    title: "Partnerships",
    description: "Announced partnerships, once signed.",
    image: "/images/newsroom/7.png",
    imageAlt: "Audience and speakers gathered in a bright conference hall",
    Icon: CategoryPartnershipsIcon,
  },
  {
    title: "Research",
    description: "Published studies and findings.",
    image: "/images/newsroom/8.png",
    imageAlt: "Researchers collaborating around monitors in a study room",
    Icon: CategoryResearchIcon,
  },
  {
    title: "Trust & security",
    description: "Statements on security and privacy.",
    image: "/images/newsroom/9.png",
    imageAlt: "Security operations team seated in front of status displays",
    Icon: CategoryTrustIcon,
  },
  {
    title: "Events",
    description: "Talks and events we take part in.",
    image: "/images/newsroom/10.png",
    imageAlt: "Team members talking in an office workspace before an event",
    Icon: CategoryEventsIcon,
  },
] as const;

function DateAnnouncedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M12.5 4.25 7.25 6.75H4.25a.75.75 0 0 0-.75.75v1.5a.75.75 0 0 0 .75.75h3l5.25 2.5v-8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DateEventIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.75"
        y="3.5"
        width="10.5"
        height="9.75"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.75 6.75h10.5M5.5 2.25v2.25M10.5 2.25v2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DateUpdatedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m9.75 3.25 3 3-6.75 6.75H3v-3l6.75-6.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const THREE_DATES = [
  {
    title: "Announced",
    description: "When we published the news.",
    Icon: DateAnnouncedIcon,
  },
  {
    title: "Event date",
    description: "When the thing itself happens or happened.",
    Icon: DateEventIcon,
  },
  {
    title: "Updated",
    description: "When the post was last corrected.",
    Icon: DateUpdatedIcon,
  },
] as const;

function ReleaseOwnerIcon() {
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

function ReleaseQuotesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="6" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="11" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M2.5 13c0-1.85 1.6-3 3.5-3s3.5 1.15 3.5 3M9.5 13c.2-1.45 1.35-2.4 2.75-2.4 1.15 0 2.15.65 2.5 1.65"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReleasePermalinkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M6.5 9.5 9.5 6.5M5.5 7.25 4.25 8.5a2.12 2.12 0 1 0 3 3l1.25-1.25M10.5 8.75l1.25-1.25a2.12 2.12 0 1 0-3-3L7.5 5.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const RELEASE_CHECKS = [
  { label: "Approved by an editorial owner", Icon: ReleaseOwnerIcon },
  { label: "Quotes approved by the speaker", Icon: ReleaseQuotesIcon },
  { label: "A permanent link that never breaks", Icon: ReleasePermalinkIcon },
] as const;

const SPECIMEN_RELEASE_FIELDS = [
  {
    label: "Dateline",
    value: "SACRAMENTO, Calif. \u00b7 8 Dec 2026",
  },
  {
    label: "Summary",
    value:
      "ZoiQuest has opened its European headquarters in London to support customers across the UK and Europe.",
  },
  {
    label: "Body",
    value:
      "The office at 167\u2013169 Great Portland Street will host product, research and customer teams. Hiring for open roles will be announced on the Careers page.",
  },
  {
    label: "Quote",
    value:
      "\u201cBeing closer to our European customers helps us understand how search differs across markets.\u201d \u00b7 Maya Raman, Chief Executive Officer",
  },
  {
    label: "About ZoiQuest",
    value:
      "ZoiQuest is a search and AI visibility intelligence platform that helps teams understand how they appear in search and AI answers, with evidence and honest limits.",
  },
  {
    label: "Media contact",
    value: "newsroom.zoiqiest.com",
  },
] as const;

function MediaKitLogoIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <rect
        x="2.5"
        y="3"
        width="11"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle cx="6" cy="6.5" r="1" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="m3.5 11.5 3-2.75 2 1.75 2-2 2 3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MediaKitProductIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <rect
        x="2.25"
        y="3"
        width="11.5"
        height="8"
        rx="1.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.5 13.5h5M8 11v2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MediaKitLeadershipIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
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

function MediaKitFactSheetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M9.75 2.5H4.25A1.5 1.5 0 0 0 2.75 4v8A1.5 1.5 0 0 0 4.25 13.5h7.5a1.5 1.5 0 0 0 1.5-1.5V6l-3.5-3.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 7.5h5M5.5 10.25h3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const MEDIA_KIT_ASSETS = [
  {
    title: "Logo & brand",
    description: "Approved logo files with usage guidance.",
    image: "/images/newsroom/13.png",
    imageAlt: "Reporter holding a news microphone during an interview",
    Icon: MediaKitLogoIcon,
  },
  {
    title: "Product images",
    description: "Screenshots using sample data only.",
    image: "/images/newsroom/14.png",
    imageAlt:
      "Smartphone in a wooden stand displaying news coverage beside a laptop",
    Icon: MediaKitProductIcon,
  },
  {
    title: "Leadership photos",
    description: "Only with each person\u2019s consent.",
    image: "/images/newsroom/15.png",
    imageAlt: "Leadership team standing together for an official group photo",
    Icon: MediaKitLeadershipIcon,
  },
  {
    title: "Fact sheet",
    description: "Verified company facts and figures.",
    image: "/images/newsroom/16.png",
    imageAlt: "Analyst reviewing company facts and live telemetry boards",
    Icon: MediaKitFactSheetIcon,
  },
] as const;

const CORRECTION_LOG_ROWS = [
  {
    label: "Update 2",
    detail: "Corrected the event date from 28/11/2026 to 14/12/2026.",
    date: "15/12/2026",
    muted: false,
  },
  {
    label: "Update 1",
    detail: "Added a link to the full report.",
    date: "16/12/2026",
    muted: false,
  },
  {
    label: "Original",
    detail: "First published.",
    date: "16/12/2026",
    muted: true,
  },
] as const;

const REUSE_YOU_MAY = [
  "Use logos as provided, unaltered",
  "Credit images as stated",
  "Use screenshots to report on ZoiQuest",
] as const;

const REUSE_PLEASE_DONT = [
  "Imply endorsement or partnership",
  "Edit people\u2019s photos",
  "Use assets in advertising without permission",
] as const;

function PressMailIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.75 4.75A1.25 1.25 0 0 1 4 3.5h8a1.25 1.25 0 0 1 1.25 1.25v6.5A1.25 1.25 0 0 1 12 12.5H4a1.25 1.25 0 0 1-1.25-1.25v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m3.25 5 4.75 3.25L12.75 5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PressClockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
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

const MORE_NEWSROOM_PAGES = [
  {
    eyebrow: "Company",
    title: "About ZoiQuest",
    description: "Who we are and what we stand for.",
    href: "/about",
  },
  {
    eyebrow: "Company",
    title: "Contact us",
    description: "Every way to reach us.",
    href: "/contact",
  },
  {
    eyebrow: "Get help",
    title: "Release notes",
    description: "Changes to the ZoiQuest product.",
    href: "/release-notes",
  },
  {
    eyebrow: "Research & insights",
    title: "Search & AI updates",
    description: "Changes from search and AI providers.",
    href: "/search-ai-updates",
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

const NEWSROOM_FAQ_ITEMS = [
  {
    question: "Where can I find official announcements?",
    answer:
      "Here. The Newsroom shows only approved announcements, each at its own permanent link.",
  },
  {
    question: "How are corrections handled?",
    answer:
      "When a post needs a correction, we record what changed and when in a visible revision log rather than quietly rewriting earlier facts.",
  },
  {
    question: "Can journalists reuse photos and logos?",
    answer:
      "Journalists may use approved assets according to each item\u2019s stated terms and attribution credit once cleared and published.",
  },
  {
    question: "Are upcoming launches announced here?",
    answer:
      "No. We publish only what has been approved and do not present unannounced future roadmaps or plans as news.",
  },
  {
    question: "Who handles press enquiries?",
    answer:
      "Our press team handles media requests, interview enquiries, and background questions through our official press contact channel.",
  },
  {
    question: "Can I subscribe to news alerts?",
    answer:
      "Automated news alerts are not active yet; check the Newsroom directly for newly approved announcements.",
  },
] as const;

export default function NewsroomSections() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* 1. Latest news — Nothing announced yet (White section) */}
      <section
        id="latest-news"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Latest news
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Nothing announced yet
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              The first announcement will appear here once it&apos;s approved.
              We don&apos;t fill this space with sample headlines.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,680fr)_minmax(0,210fr)_minmax(0,210fr)]">
            <div>
              <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                Search news
              </label>
              <div className="mt-1.5 flex h-[38px] items-center gap-2.5 rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#7A9193]">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[#7A9193]"
                >
                  <circle
                    cx="7.25"
                    cy="7.25"
                    r="4.25"
                    stroke="currentColor"
                    strokeWidth="1.35"
                  />
                  <path
                    d="m10.5 10.5 2.75 2.75"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="truncate">
                  Search opens once posts are published
                </span>
              </div>
            </div>

            {FILTER_SELECTS.map(({ label, value }) => (
              <div key={label}>
                <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                  {label}
                </label>
                <div className="mt-1.5 flex h-[38px] items-center justify-between rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#7A9193]">
                  <span>{value}</span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-[#7A9193]"
                  >
                    <path
                      d="m4.5 6.5 3.5 3.5 3.5-3.5"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,680fr)_minmax(0,420fr)]">
            <div className="flex min-h-[250px] flex-col items-center justify-center rounded-[18px] border border-dashed border-[#CBE0DF] bg-[#F7FBFA] px-6 py-10 text-center">
              <div className="inline-flex size-10 items-center justify-center rounded-[10px] border border-[#DCEAE8] bg-white shadow-[0_2px_8px_rgba(7,40,44,0.04)]">
                <EmptyNewsIcon />
              </div>

              <h3 className="mt-4 text-[16px] font-bold leading-[22px] text-[#07282C]">
                No announcements published yet
              </h3>

              <p className="mt-1.5 max-w-[420px] text-[12px] leading-[18px] text-[#6B8284]">
                For product changes, see{" "}
                <Link
                  href="/release-notes"
                  className="font-medium text-[#0E7A72] hover:underline"
                >
                  Release notes
                </Link>
                . For changes from search and AI providers, see{" "}
                <Link
                  href="/search-ai-updates"
                  className="font-medium text-[#0E7A72] hover:underline"
                >
                  Search &amp; AI updates
                </Link>
                .
              </p>
            </div>

            <div className="relative min-h-[250px] w-full overflow-hidden rounded-[18px] bg-[#06181A] shadow-[0_8px_24px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/newsroom/3.png"
                alt="Editorial researchers reviewing notes and evidence board in a dark studio"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured story — How a featured announcement will look (Soft tint #F5F9F9 section) */}
      <section
        id="featured-story"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Featured story
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                How a featured
                <br />
                announcement will look
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              The most important approved story sits here. Until there is one,
              this is only a layout example.
            </p>
          </div>

          <article className="mt-9 grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#E3ECEC] bg-white shadow-[0_10px_30px_rgba(7,40,44,0.05)] lg:mt-10 lg:grid-cols-[minmax(0,560fr)_minmax(0,540fr)]">
            <div className="relative min-h-[240px] w-full bg-[#DCE6E8] sm:min-h-[300px]">
              <Image
                src="/images/newsroom/4.png"
                alt="Executive reviewing printed briefing notes by floor-to-ceiling windows"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#B8E6E1] bg-[#E8F8F6] px-2.5 py-0.5 text-[10px] font-bold leading-[14px] text-[#0E7A72]">
                  Company
                </span>
                <span className="inline-flex items-center rounded-full border border-[#F3D8CE] bg-[#FDECE5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase leading-[14px] tracking-[0.05em] text-[#B85435]">
                  Layout example
                </span>
              </div>

              <h3 className="mt-4 text-[22px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#07282C] sm:text-[26px]">
                ZoiQuest opens European headquarters in London
              </h3>

              <p className="mt-2.5 max-w-[430px] text-[13px] leading-[20px] text-[#51696B]">
                Our new London office brings product, research and customer
                teams closer to customers across the UK and Europe.
              </p>

              <p className="mt-4 text-[11px] leading-[16px] text-[#7A9193]">
                Announced 8 Dec 2026 &middot; 3 min read
              </p>

              <div className="mt-5">
                <span className="group inline-flex items-center gap-1.5 text-[12.5px] font-bold leading-[18px] text-[#0E7A72]">
                  <span>Read the announcement</span>
                  <ArrowRightSmallIcon />
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Categories — Six kinds of news (White section) */}
      <section
        id="news-categories"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Categories
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Six kinds of news
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Each announcement is filed under one category, so you can follow
              what matters to you.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
            {NEWS_CATEGORIES.map(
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
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <Icon />
                        <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                          {title}
                        </h3>
                      </div>

                      <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                        {description}
                      </p>
                    </div>

                    <p className="mt-4 text-[10.5px] font-medium text-[#8FA9AC]">
                      No posts yet
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 4. Dates — Three dates, never mixed up (Soft tint #F5F9F9 section) */}
      <section
        id="news-dates"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,635fr)_minmax(0,465fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Dates
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Three dates, never mixed up
              </h2>

              <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                An announcement about a future launch isn&apos;t the launch.
                Each post shows its dates separately, so nothing planned looks
                like it already happened.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {THREE_DATES.map(({ title, description, Icon }) => (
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

            <div className="relative aspect-[465/410] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/newsroom/11.png"
                alt="Speaker reading prepared notes into a broadcast microphone"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Inside a press release & Quotes & spokespeople (White section) */}
      <section
        id="press-release-structure"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Inside a press release sub-block */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,430fr)_minmax(0,670fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Inside a press release
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Built so every line can
                <br />
                be checked
              </h2>

              <p className="mt-3.5 max-w-[410px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                Each release follows the same structure. Every fact has an
                owner, every quote is approved by the person quoted, and the
                contact is a real, monitored address.
              </p>

              <ul className="mt-6 space-y-3">
                {RELEASE_CHECKS.map(({ label, Icon }) => (
                  <li key={label} className="flex items-center gap-2.5">
                    <Icon />
                    <span className="text-[12.5px] font-medium leading-[18px] text-[#4A6366]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_12px_34px_rgba(7,40,44,0.05)] sm:p-7">
              <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C] sm:text-[15.5px]">
                ZoiQuest opens European headquarters in London
              </h3>

              <dl className="mt-4 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3] text-[11.5px] leading-[18px]">
                {SPECIMEN_RELEASE_FIELDS.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 gap-1.5 py-3 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-semibold text-[#0E7A72]">{label}</dt>
                    <dd className="text-[#51696B]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Quotes & spokespeople sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,520fr)_minmax(0,580fr)] lg:gap-12">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] bg-[#0B2D32] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
                <Image
                  src="/images/newsroom/12.png"
                  alt="Spokespeople seated in front of a breaking news backdrop"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-top"
                />
              </div>

              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Quotes &amp; spokespeople
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  Real words from real people
                </h2>

                <p className="mt-3.5 max-w-[490px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                  We never invent quotes or customer testimonials. Every quote
                  is approved by the person who said it, with their name and
                  role, and partners approve anything said about them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Media kit — Assets you'll be able to use (Dark #062428 section) */}
      <section
        id="media-kit"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Media kit
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                Assets you&apos;ll be able to use
              </h2>
            </div>

            <p className="max-w-[445px] text-[13px] leading-[20px] text-[#9EB7B9] sm:text-[14px] sm:leading-[22px]">
              Each file will come with its rights and usage terms. Downloads
              appear only once those are cleared.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {MEDIA_KIT_ASSETS.map(
              ({ title, description, image, imageAlt, Icon }) => (
                <article
                  key={title}
                  className="flex flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#0A2E33]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E3A40]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center gap-2">
                      <Icon />
                      <h3 className="text-[13.5px] font-bold leading-[18px] text-white">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-1.5 text-[11.5px] leading-[17px] text-[#8FA9AC]">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 7. Corrections & Reuse rights (White section) */}
      <section
        id="corrections-and-reuse"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Corrections sub-block */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,410fr)_minmax(0,690fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Corrections
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[40px]">
                Changes are dated and
                visible
              </h2>

              <p className="mt-3 max-w-[380px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                If we correct a post, we say what changed and when. The original
                stays on record, and nothing is quietly rewritten.
              </p>
            </div>

            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_10px_30px_rgba(7,40,44,0.05)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#7A9193]">
                  Correction log &middot; Specimen
                </p>

                <span className="inline-flex items-center rounded-full border border-[#F3D8CE] bg-[#FDECE5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#B85435]">
                  Illustrative
                </span>
              </div>

              <div className="mt-4 divide-y divide-[#EDF3F3]">
                {CORRECTION_LOG_ROWS.map(({ label, detail, date, muted }) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 py-3.5 text-[11.5px] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                      <span
                        className={`w-16 shrink-0 font-bold ${
                          muted ? "text-[#7A9193]" : "text-[#07282C]"
                        }`}
                      >
                        {label}
                      </span>
                      <span
                        className={muted ? "text-[#7A9193]" : "text-[#51696B]"}
                      >
                        {detail}
                      </span>
                    </div>

                    <span className="shrink-0 font-mono text-[11px] text-[#7A9193]">
                      {date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Reuse rights sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,620fr)_minmax(0,480fr)] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Reuse rights
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  How you can use our assets
                </h2>

                <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                  General guidance, to be confirmed in each asset&apos;s terms.
                  If you&apos;re unsure, contact the press team first.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-[16px] border border-[#CBE8E4] bg-white p-5 shadow-[0_3px_12px_rgba(7,40,44,0.03)]">
                    <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#0E7A72]">
                      <span className="inline-flex size-4 items-center justify-center rounded-full border border-[#0E7A72] text-[10px]">
                        &check;
                      </span>
                      <span>You may</span>
                    </div>

                    <ul className="mt-3.5 space-y-2.5 text-[11.5px] leading-[17px] text-[#51696B]">
                      {REUSE_YOU_MAY.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-0.5 font-bold text-[#0E7A72]">
                            &check;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[16px] border border-[#F3D8CE] bg-white p-5 shadow-[0_3px_12px_rgba(7,40,44,0.03)]">
                    <div className="flex items-center gap-2 text-[12.5px] font-bold text-[#B85435]">
                      <span className="inline-flex size-4 items-center justify-center rounded-full border border-[#B85435] text-[10px]">
                        &times;
                      </span>
                      <span>Please don&apos;t</span>
                    </div>

                    <ul className="mt-3.5 space-y-2.5 text-[11.5px] leading-[17px] text-[#51696B]">
                      {REUSE_PLEASE_DONT.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-0.5 font-bold text-[#B85435]">
                            &times;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[480/420] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
                <Image
                  src="/images/newsroom/17.png"
                  alt="Two spokespeople standing in a modern reception and briefing area"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. For journalists — Working on a story? (Soft tint #F5F9F9 section with rounded dark #062428 banner) */}
      <section
        id="press-contact"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="rounded-[24px] bg-[#062428] px-6 py-10 text-white shadow-[0_14px_36px_rgba(7,40,44,0.12)] sm:rounded-[28px] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,510fr)_minmax(0,530fr)] lg:gap-12">
              <div>
                <p className="text-[12px] font-semibold leading-[16px] tracking-[0.01em] text-[#7BD5CE]">
                  / For journalists
                </p>

                <h2 className="mt-2.5 text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[36px] lg:text-[40px]">
                  Working on a story?
                </h2>

                <p className="mt-3.5 max-w-[440px] text-[12.5px] leading-[19px] text-[#9EB7B9] sm:text-[13px] sm:leading-[20px]">
                  Contact our press team for interviews, comments or background.
                  We&apos;ll give you approved facts, and tell you clearly when
                  we can&apos;t comment.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3.5 rounded-[12px] border border-white/10 bg-[#0B2F34] px-4 py-3.5">
                  <PressMailIcon />
                  <div>
                    <h3 className="text-[13px] font-bold leading-[18px] text-white">
                      Press email
                    </h3>
                    <p className="mt-0.5 text-[11.5px] leading-[16px] text-[#8FA9AC]">
                      <span className="font-mono text-[#CBE3E4]">
                        newsroom.zoiqiest.com
                      </span>{" "}
                      &middot; being confirmed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-[12px] border border-dashed border-white/15 bg-[#0B2F34]/75 px-4 py-3.5">
                  <PressClockIcon />
                  <div>
                    <h3 className="text-[13px] font-bold leading-[18px] text-white">
                      Response times
                    </h3>
                    <p className="mt-0.5 text-[11.5px] leading-[16px] text-[#8FA9AC]">
                      Not published yet
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. More from ZoiQuest — Looking for something else? (White section) */}
      <section
        id="more-newsroom-pages"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / More from ZoiQuest
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Looking for something else?
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Product changes, industry updates and company information.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
            {MORE_NEWSROOM_PAGES.map(
              ({ eyebrow, title, description, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="group flex flex-col justify-between rounded-[18px] border border-[#E3ECEC] bg-white p-5 shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
                >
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
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 10. Newsroom questions — Frequently asked (Soft tint #F5F9F9 section) */}
      <section
        id="newsroom-faq"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[780px]">
            <div className="text-center">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Newsroom questions
              </p>

              <h2 className="mt-2 text-[34px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[42px] lg:text-[46px]">
                Frequently asked
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E3ECEC] border-b border-[#E3ECEC]">
              {NEWSROOM_FAQ_ITEMS.map(({ question, answer }, index) => {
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
