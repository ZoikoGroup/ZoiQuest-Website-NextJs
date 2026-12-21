"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";
const ICON = "/images/research-benchmarks/icons/";

const FILTERS = [
  { label: "Theme", defaultOption: "All themes" },
  { label: "Market & language", defaultOption: "All markets" },
  { label: "Provider", defaultOption: "All providers" },
  { label: "Period", defaultOption: "Any time" },
] as const;

export default function PublishedStudies() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_526px] lg:gap-16">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Published studies
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Nothing to show yet, and we won't fake it" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#4C6669]">
              Filters open once real studies are published. Until then, there
              are no charts, sample sizes or &ldquo;latest findings&rdquo; here.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FILTERS.map((filter) => (
              <div key={filter.label} className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#0C2E30]">
                  {filter.label}
                </label>
                <div className="relative">
                  <select
                    disabled
                    aria-label={filter.label}
                    defaultValue={filter.defaultOption}
                    className="h-11 w-full appearance-none rounded-[10px] border border-[#DCE8E8] bg-[#F4F8F8] px-4 pr-10 text-sm font-medium text-[#4C6669] opacity-85"
                  >
                    <option value={filter.defaultOption}>
                      {filter.defaultOption}
                    </option>
                  </select>
                  <Image
                    src={`${ICON}faq-chevron.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 rotate-180 opacity-60"
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_398px]">
            <div className="flex flex-col items-center justify-center rounded-[20px] border border-dashed border-[#A8C2C3] bg-[#F4F8F8] p-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-white shadow-sm">
                <Image
                  src={`${ICON}empty-studies.svg`}
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 text-[22px] font-bold text-[#0C2E30]">
                No studies published yet
              </h3>
              <p className="mt-2 max-w-[520px] text-[15px] leading-[1.6] text-[#4C6669]">
                The first study will appear here after its data, method and
                rights have been independently reviewed.
              </p>
              <Link
                href="#research-standard"
                className="mt-5 inline-flex items-center rounded-full border border-[#BBD3D3] bg-white px-4 py-2 text-sm font-bold text-[#0A6B66] transition-colors hover:border-[#0A6B66] hover:bg-[#E2F7F4]"
              >
                Read our research standard
              </Link>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-[20px]">
              <Image
                src={`${IMG}no-studies-yet.webp`}
                alt="Editorial review desk preparing future benchmark publications"
                fill
                sizes="(max-width: 1024px) 100vw, 398px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
