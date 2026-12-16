import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CheckIcon, XIcon } from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const COLUMNS = [
  {
    is: true,
    label: "GEO is about",
    points: [
      "Useful, original sources",
      "Clear evidence and dates",
      "Sensible access decisions",
    ],
  },
  {
    is: false,
    label: "GEO can’t",
    points: [
      "Guarantee inclusion",
      "Guarantee citations or traffic",
      "Work the same everywhere",
    ],
  },
];

/** Section 01 — WHAT GEO MEANS (A research term, not a platform program) */
export default function WhatGeoMeans() {
  return (
    <section
      id="what-geo-means"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_548px] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>01 · What GEO means</Eyebrow>
            <SplitText
              as="h2"
              lines={["A research term, not a", "platform program"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "“Generative Engine Optimization” came from academic research into how",
                  "content shows up in AI-generated answers. Practitioners now use it loosely. No",
                  "AI provider runs an official GEO program.",
                ]}
              />
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {COLUMNS.map(({ is, label, points }, i) => (
              <Reveal key={label} delay={i * 80} className="h-full">
                <div
                  className={`h-full rounded-[16px] border p-5 ${
                    is
                      ? "border-[#BFE3DF] bg-[#F1FAF9]"
                      : "border-[#F2CDBE] bg-white"
                  }`}
                >
                  <p
                    className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-bold ${
                      is
                        ? "bg-[#DDF3F0] text-[#0A6B66]"
                        : "bg-[#FCEBE4] text-[#8A3B1C]"
                    }`}
                  >
                    {is ? (
                      <CheckIcon className="size-4 shrink-0" />
                    ) : (
                      <XIcon className="size-4 shrink-0 text-[#B5502A]" />
                    )}
                    {label}
                  </p>
                  <ul className="mt-4 space-y-1.5 pl-2">
                    {points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[14.5px] leading-[22px] text-[#0C2E30]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[9px] size-1 shrink-0 rounded-full bg-[#0C2E30]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="relative mx-auto aspect-[548/439] w-full max-w-[548px] overflow-hidden rounded-[20px]">
            <Image
              src="/images/geo-guide/what-geo-means-search-bar.webp"
              alt="Hands typing on a laptop beneath a search bar graphic"
              fill
              sizes="(min-width: 1280px) 548px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
