import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { MegaphoneIcon, SearchIcon, type IconComponent } from "./icons";
import { BODY, CONTAINER, Eyebrow, H2, Lines } from "./ui";

const LISTINGS: {
  icon: IconComponent;
  label: string;
  points: string[];
  organic: boolean;
}[] = [
  {
    icon: SearchIcon,
    label: "Organic (SEO)",
    points: [
      "Unpaid listings",
      "Chosen by the search engine",
      "Builds over time",
      "No guaranteed position",
    ],
    organic: true,
  },
  {
    icon: MegaphoneIcon,
    label: "Paid (ads)",
    points: [
      "Marked as sponsored",
      "Bought through an ad auction",
      "Stops when spending stops",
      "Not part of SEO",
    ],
    organic: false,
  },
];

/** Section 01 — WHAT SEO MEANS (Unpaid results, earned by being useful) */
export default function WhatSeoMeans() {
  return (
    <section
      id="what-seo-means"
      className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_548px] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>01 · What SEO means</Eyebrow>
            <SplitText
              as="h2"
              lines={["Unpaid results, earned by", "being useful"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Search results pages usually mix two kinds of listing. SEO is only about the",
                  "unpaid kind. Nothing you do can buy or guarantee a position there.",
                ]}
              />
            </p>
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {LISTINGS.map(({ icon: Icon, label, points, organic }, i) => (
              <Reveal key={label} delay={i * 80} className="h-full">
                <div
                  className={`h-full rounded-[16px] border p-5 ${
                    organic
                      ? "border-[#BFE3DF] bg-[#F1FAF9]"
                      : "border-[#E3ECEC] bg-white"
                  }`}
                >
                  <p
                    className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-bold ${
                      organic
                        ? "bg-[#DDF3F0] text-[#0A6B66]"
                        : "bg-[#EEF3F3] text-[#51696B]"
                    }`}
                  >
                    <Icon className="size-4 shrink-0" />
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
              src="/images/fundamentals/what-seo-means-laptop.webp"
              alt="Person working on a laptop showing a project planning chart"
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
