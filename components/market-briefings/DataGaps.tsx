import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const GAP_LABELS: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Missing",
    description: "Not collected.",
    icon: "/images/market-briefings/icons/gap-1.svg",
  },
  {
    title: "Suppressed",
    description: "Hidden to protect privacy.",
    icon: "/images/market-briefings/icons/gap-2.svg",
  },
  {
    title: "Unavailable",
    description: "The source didn't provide it.",
    icon: "/images/market-briefings/icons/gap-3.svg",
  },
  {
    title: "Not assessed",
    description: "Not checked yet.",
    icon: "/images/market-briefings/icons/gap-4.svg",
  },
  {
    title: "True zero",
    description: (
      <>
        Measured, and actually
        <br />
        zero.
      </>
    ),
    icon: "/images/market-briefings/icons/gap-5.svg",
  },
];

/** Section 10 — Gaps in the data (A blank isn't a zero) */
export default function DataGaps() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,668fr)_minmax(0,508fr)] lg:gap-10 min-[1400px]:gap-[64px]">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Gaps in the data
              </p>

              <SplitText
                as="h2"
                text="A blank isn't a zero"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[15.5px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
                <span className="xl:whitespace-nowrap">
                  Five different reasons a value might be empty, each shown with
                  its own label. We
                </span>
                <br className="hidden xl:inline" /> never fill gaps with zeros
                or guesses.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {GAP_LABELS.map((item) => (
                  <div
                    key={item.title}
                    className="flex min-h-[113px] flex-col rounded-[14px] border border-[#E3ECEC] bg-white p-4"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5 shrink-0"
                    />
                    <h3 className="mt-2.5 text-[16px] font-bold leading-[21.86px] text-[#0C2E30]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[21px] text-[#51696B]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative aspect-square w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/market-briefings/data-gaps.webp"
                alt="Separating missing, suppressed, unavailable, not assessed, and true zero data"
                fill
                sizes="(min-width: 1400px) 508px, (min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
