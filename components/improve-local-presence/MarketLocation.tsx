"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const POINTS = [
  "No default market is assumed.",
  "Declining location sharing changes nothing on this page.",
  "Market and language are set apart from the searcher’s position.",
];

/** Section 04 — MARKET + LOCATION (You choose the market. We don’t guess it.) */
export default function MarketLocation() {
  const [shareLocation, setShareLocation] = useState(false);

  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_500px] lg:gap-14 xl:grid-cols-[1fr_560px] xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Market &amp; language
              </p>
              <SplitText
                as="h2"
                lines={["You choose the market.", "We don’t guess it."]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="max-w-[590px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Geography and language are explicit settings, never inferred
                <br className="hidden md:inline" /> from where you are. Precise
                location is opt-in, and declining
                <br className="hidden md:inline" /> leaves the full page
                available.
              </p>

              <ul className="mt-2 flex flex-col gap-3">
                {POINTS.map((text) => (
                  <li
                    key={text}
                    className="flex items-start gap-3 text-[15px] leading-6 text-[#07282C]"
                  >
                    <Image
                      src="/images/improve-local-presence/icons/market-check.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="mt-[1px] size-[22px] shrink-0"
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div
              aria-label="Illustrative market and language selector"
              className="flex flex-col gap-[18px] rounded-[28px] border border-[#DCE8E8] bg-white p-6 shadow-[0_24px_60px_0_rgba(7,40,44,0.08)] sm:p-[33px]"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                  Research setup
                </h3>
                <span className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-[11px] text-[12px] font-bold leading-[15.3px] text-[#0A766F]">
                  Specimen
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[15px] font-semibold leading-[19.12px] text-[#07282C]">
                  Market
                </span>
                <div className="flex h-[53px] items-center rounded-[12px] border border-[#DCE8E8] bg-[#F4F8F8]/70 px-[21px] text-[16px] font-semibold leading-none text-[#4A5F62]">
                  Choose a market
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[15px] font-semibold leading-[19.12px] text-[#07282C]">
                  Language
                </span>
                <div className="flex h-[53px] items-center rounded-[12px] border border-[#DCE8E8] bg-[#F4F8F8]/70 px-[21px] text-[16px] font-semibold leading-none text-[#4A5F62]">
                  Choose a language
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-[14px] border border-[#DCE8E8] px-[19px] py-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[16px] font-bold leading-[20.4px] text-[#07282C]">
                    Share precise location
                  </span>
                  <span className="text-[13px] leading-[16.57px] text-[#4A5F62]">
                    Optional, and off by default
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={shareLocation}
                  aria-label="Share precise location"
                  onClick={() => setShareLocation((v) => !v)}
                  className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                    shareLocation ? "bg-[#00C8B8]" : "bg-[#CFDCDC]"
                  }`}
                >
                  <span
                    className={`inline-block size-[22px] rounded-full bg-white shadow-[0_1px_3px_rgba(7,40,44,0.2)] transition-transform ${
                      shareLocation ? "translate-x-[23px]" : "translate-x-[3px]"
                    }`}
                  />
                </button>
              </div>

              <p className="text-[13px] leading-[19.5px] text-[#4A5F62]">
                Illustrative. The real selector appears only where coverage is
                confirmed.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
