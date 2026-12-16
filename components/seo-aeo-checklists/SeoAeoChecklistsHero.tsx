"use client";

import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowDownIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-[18px] shrink-0 text-[#07282C]"
    >
      <path
        d="M9 3.75v10.5m0 0-4-4m4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PrintWorksheetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#9EB7B9]"
    >
      <path
        d="M4.5 5.25V2.5h7v2.75M4.5 11.5H3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="4.5"
        y="9.25"
        width="7"
        height="4.25"
        rx="0.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

/** Section 01 — SEO/AEO CHECKLISTS HERO (SEO/AEO checklists. Real steps, no fake scans.) */
export default function SeoAeoChecklistsHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#062428] text-white lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 76% 48%, rgba(0, 200, 184, 0.12) 0%, rgba(6, 36, 40, 0) 58%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[86px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,625fr)_minmax(0,520fr)] lg:gap-8 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-3.5 w-[2.5px] rounded-full bg-[#00C8B8]"
              />
              <p className="text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.2em] text-[#9EB7B9] min-[1400px]:text-[12.5px]">
                Guides &amp; practical tools
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-3.5 text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(46px,4.3vw,64px)] lg:leading-[1.04] min-[1400px]:text-[66px] min-[1400px]:leading-[72px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">SEO/AEO checklists.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                Real steps, no fake
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                scans.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 max-w-[540px] text-base leading-7 text-[#9EB7B9] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14.5px,1.22vw,17.5px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[18px] min-[1400px]:leading-[29.5px]"
              style={{ animationDelay: "180ms" }}
            >
              Twenty-four practical checks for search and answer visibility.
              Each one tells you what to look at, how to check it yourself, what
              evidence to keep and what it can&apos;t promise. No sign-up, no
              made-up score.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#checklists"
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[24px] text-[14.5px] font-bold leading-[20px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[15.5px]"
              >
                <span>Browse the checklists</span>
                <ArrowDownIcon />
              </Link>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-[24px] text-[14.5px] font-bold leading-[20px] text-white transition-colors hover:bg-white/10 min-[1400px]:text-[15.5px]"
              >
                <PrintWorksheetIcon />
                <span>Print a worksheet</span>
              </button>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="relative aspect-[520/365] w-full overflow-hidden rounded-[22px] bg-[#0A2E33] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <Image
                src="/images/seo/1.png"
                alt="Hand marking off checklist items next to a laptop displaying SEO and AEO audit checks"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
