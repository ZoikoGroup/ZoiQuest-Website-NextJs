import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

const PROVENANCE_ITEMS = [
  {
    icon: `${ICON}provenance-source.svg`,
    text: "Source family and collection date",
  },
  {
    icon: `${ICON}provenance-rights.svg`,
    text: "Permitted display and reuse",
  },
  {
    icon: `${ICON}provenance-limits.svg`,
    text: "Limits, sampling and ambiguous identity in plain words",
  },
];

/** Section 11 — Provenance and rights (Where it came from, and what may be shown) */
export default function ProvenanceRights() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative h-[300px] overflow-hidden rounded-[28px] bg-[#0B3D44] sm:h-[423px]">
              <Image
                src={`${IMG}provenance-reviewing-charts.webp`}
                alt="Reviewing provenance and source charts"
                fill
                sizes="(max-width: 1024px) 100vw, 588px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#5BE3D6]">
                / Provenance and rights
              </p>
              <SplitText
                as="h2"
                text="Where it came from, and what may be shown"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
                Source family, access terms, capture and publish dates, and any
                retention or display restriction. Reuse is license-bound, and
                where rights are unknown the page fails closed.
              </p>

              <ul className="mt-2 flex flex-col gap-3">
                {PROVENANCE_ITEMS.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-center gap-3 text-base text-white"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px] shrink-0"
                    />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
