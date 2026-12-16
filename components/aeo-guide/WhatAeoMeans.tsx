import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CheckIcon, XIcon } from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const COLUMNS = [
  {
    is: true,
    label: "AEO is",
    points: [
      "Clear, accurate answers",
      "Sourced claims with dates",
      "Built on good SEO basics",
    ],
  },
  {
    is: false,
    label: "AEO isn't",
    points: [
      "An official ranking program",
      "A way to guarantee citations",
      "The same on every platform",
    ],
  },
];

/** Section 01 — WHAT AEO MEANS (Clear answers for people, wherever they ask) */
export default function WhatAeoMeans() {
  return (
    <section
      id="what-aeo-means"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_548px] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>01 · What AEO means</Eyebrow>
            <SplitText
              as="h2"
              lines={["Clear answers for people,", "wherever they ask"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Answer engines are systems that respond to a question with an answer, not just",
                  "a list of links. AEO means making your content easy to understand, quote and",
                  "check.",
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
          <div className="relative mx-auto aspect-[548/438] w-full max-w-[548px] overflow-hidden rounded-[20px]">
            <Image
              src="/images/aeo-guide/what-aeo-means-team.webp"
              alt="Three colleagues reviewing documents together at a laptop"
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
