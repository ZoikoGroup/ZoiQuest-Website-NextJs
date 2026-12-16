import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LABELS: {
  badge: string;
  badgeBg: string;
  badgeText: string;
  icon: string;
  summary: ReactNode;
  example: ReactNode;
}[] = [
  {
    badge: "Observed",
    badgeBg: "bg-[#E2F7F4]",
    badgeText: "text-[#0A6B66]",
    icon: "/images/market-briefings/icons/label-observed.svg",
    summary: (
      <>
        What the data actually
        <br />
        shows.
      </>
    ),
    example: (
      <>
        <span className="xl:whitespace-nowrap">
          &ldquo;Search interest for [TOPIC]
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">in [COUNTRY] rose between</span>
        <br className="hidden xl:inline" /> [MONTH] and [MONTH].&rdquo;
      </>
    ),
  },
  {
    badge: "Analysis",
    badgeBg: "bg-[#E6EFEF]",
    badgeText: "text-[#10535A]",
    icon: "/images/market-briefings/icons/label-analysis.svg",
    summary: (
      <>
        A calculation on observed
        <br />
        data.
      </>
    ),
    example: (
      <>
        <span className="xl:whitespace-nowrap">
          &ldquo;That&apos;s the highest point in
        </span>
        <br className="hidden xl:inline" /> the [N]-year window.&rdquo;
      </>
    ),
  },
  {
    badge: "Interpretation",
    badgeBg: "bg-[#FFF4D6]",
    badgeText: "text-[#7A5A00]",
    icon: "/images/market-briefings/icons/label-interpretation.svg",
    summary: (
      <>
        What it might mean. Not
        <br />
        proven.
      </>
    ),
    example: (
      <>
        <span className="xl:whitespace-nowrap">
          &ldquo;This may relate to [EVENT].
        </span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">Other explanations are</span>
        <br className="hidden xl:inline" /> possible.&rdquo;
      </>
    ),
  },
  {
    badge: "Specimen",
    badgeBg: "bg-[#FCEDE4]",
    badgeText: "text-[#8A3A12]",
    icon: "/images/market-briefings/icons/label-specimen.svg",
    summary: "An example for layout only.",
    example: (
      <>
        Never presented as real
        <br />
        evidence.
      </>
    ),
  },
  {
    badge: "Unavailable",
    badgeBg: "bg-[#EEF3F3]",
    badgeText: "text-[#51696B]",
    icon: "/images/market-briefings/icons/label-unavailable.svg",
    summary: "Data we don't have.",
    example: (
      <>
        Shown as a gap, never as
        <br />
        zero.
      </>
    ),
  },
];

/** Section 04 — How to read a briefing (Five labels keep facts and opinions apart) */
export default function HowToRead() {
  return (
    <section
      id="how-to-read"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="lg:max-w-[638px]">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
                / How to read a briefing
              </p>

              <SplitText
                as="h2"
                lines={["Five labels keep facts and", "opinions apart"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />
            </div>

            <p className="max-w-[538px] text-[15px] leading-[24px] tracking-normal text-[#B7CCCD] xl:text-[16px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
              <span className="xl:whitespace-nowrap">
                Every statement in a briefing carries one of these labels, so
                you
              </span>
              <br className="hidden xl:inline" /> always know how much weight it
              can bear.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-5">
          {LABELS.map((item, idx) => (
            <Reveal key={item.badge} delay={idx * 45} className="h-full">
              <div className="flex h-full min-h-[205px] flex-col rounded-[16px] border border-[#1E4448] bg-[#133236] p-4 min-[1400px]:p-[22px]">
                <div>
                  <span
                    className={`inline-flex h-[26px] items-center gap-1.5 rounded-full px-2.5 text-[12px] font-bold leading-[16.39px] ${item.badgeBg} ${item.badgeText}`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={14}
                      height={14}
                      unoptimized
                      className="size-3.5 shrink-0"
                    />
                    <span>{item.badge}</span>
                  </span>
                </div>

                <p className="mt-3.5 min-h-[45px] text-[14px] font-semibold leading-[21px] text-white min-[1400px]:text-[15px] min-[1400px]:leading-[22.5px]">
                  {item.summary}
                </p>

                <p className="mt-3 text-[13px] font-normal leading-[19.5px] text-[#B7CCCD] min-[1400px]:text-[14px] min-[1400px]:leading-[21px]">
                  {item.example}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
