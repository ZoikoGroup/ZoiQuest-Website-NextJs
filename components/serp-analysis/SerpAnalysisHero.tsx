"use client";

import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-[18px] shrink-0 text-[#07282C]"
    >
      <path
        d="M3.75 9h10.5m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Section 01 — SERP ANALYSIS HERO (SERP analysis. See what shapes the search results.) */
export default function SerpAnalysisHero() {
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
              <p className="text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.2em] text-[#00C8B8] min-[1400px]:text-[12.5px]">
                Search intelligence
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-3.5 text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(46px,4.3vw,64px)] lg:leading-[1.04] min-[1400px]:text-[66px] min-[1400px]:leading-[72px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">SERP analysis.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                See what shapes
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                the search results.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 max-w-[540px] text-base leading-7 text-[#9EB7B9] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14.5px,1.22vw,17.5px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[18px] min-[1400px]:leading-[29.5px]"
              style={{ animationDelay: "180ms" }}
            >
              Understand result layouts, source types and the context that
              matters (location, language, device and time) before you act on
              what you see in a search results page.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="/platform"
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[24px] text-[14.5px] font-bold leading-[20px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[15.5px]"
              >
                <span>Explore the platform</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="/demo"
                className="inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-[24px] text-[14.5px] font-bold leading-[20px] text-white transition-colors hover:bg-white/10 min-[1400px]:text-[15.5px]"
              >
                <span>Book a demo</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="relative aspect-[520/365] w-full overflow-hidden rounded-[22px] bg-[#0A2E33] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <Image
                src="/images/serp/1.png"
                alt="Analyst examining search results analytics dashboard on a desktop monitor"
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
