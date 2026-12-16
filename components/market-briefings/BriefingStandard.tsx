import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const RULES: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Territory",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Exact geography; no</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">&ldquo;global&rdquo; claim from one</span>
        <br className="hidden xl:inline" /> market.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-1.svg",
  },
  {
    title: "Category",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Versioned definitions,</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">rebased when they</span>
        <br className="hidden xl:inline" /> change.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-2.svg",
  },
  {
    title: "Time",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Collection, extraction</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">and publish dates kept</span>
        <br className="hidden xl:inline" /> apart.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-3.svg",
  },
  {
    title: "Index vs count",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Never turn an index into</span>
        <br className="hidden xl:inline" /> volume or market share.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-4.svg",
  },
  {
    title: "Comparability",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Same source, units,</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">frame and time, or no</span>
        <br className="hidden xl:inline" /> comparison.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-5.svg",
  },
  {
    title: "Missing data",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Every kind of gap</span>
        <br className="hidden xl:inline" /> labelled; no silent zeros.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-6.svg",
  },
  {
    title: "Uncertainty",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Stated, or flagged as not</span>
        <br className="hidden xl:inline" /> estimated.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-7.svg",
  },
  {
    title: "Narrative",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Every claim tied to an</span>
        <br className="hidden xl:inline" />{" "}
        <span className="xl:whitespace-nowrap">observation, with</span>
        <br className="hidden xl:inline" /> alternatives.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-8.svg",
  },
  {
    title: "Source rights",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Clear permission to</span>
        <br className="hidden xl:inline" /> collect, show and share.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-9.svg",
  },
  {
    title: "Corrections",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Dated versions, review</span>
        <br className="hidden xl:inline" /> dates and withdrawals.
      </>
    ),
    icon: "/images/market-briefings/icons/rule-10.svg",
  },
];

/** Section 11 — Our briefing standard (Ten rules behind every briefing) */
export default function BriefingStandard() {
  return (
    <section
      id="briefing-standard"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Our briefing standard
            </p>

            <SplitText
              as="h2"
              text="Ten rules behind every briefing"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[600px] text-[15px] leading-[26px] text-[#51696B] lg:text-[17px] lg:leading-[28.05px] lg:whitespace-nowrap">
              If a briefing can&apos;t meet them, it isn&apos;t published, or
              it&apos;s clearly downgraded.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-5">
          {RULES.map((rule, idx) => (
            <Reveal key={rule.title} delay={idx * 35} className="h-full">
              <div className="flex h-full min-h-[131px] items-start gap-3 rounded-[16px] border border-[#E3ECEC] bg-white p-4 min-[1400px]:p-[21px]">
                <Image
                  src={rule.icon}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="mt-0.5 size-5 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-[15px] font-bold leading-[21px] text-[#0C2E30] min-[1400px]:text-[16px] min-[1400px]:leading-[21.86px]">
                    {rule.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-normal leading-[19.5px] text-[#51696B] min-[1400px]:text-[14px] min-[1400px]:leading-[21px]">
                    {rule.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
