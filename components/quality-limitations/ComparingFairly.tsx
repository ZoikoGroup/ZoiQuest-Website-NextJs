import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CRITERIA = [
  {
    icon: "/images/quality-limitations/icons/compare-method.svg",
    title: "Method",
    description: "The same approach, at the same version.",
  },
  {
    icon: "/images/quality-limitations/icons/compare-denominator.svg",
    title: "Denominator",
    description: "The same base the figures are measured against.",
  },
  {
    icon: "/images/quality-limitations/icons/compare-scope.svg",
    title: "Scope",
    description: "The same market, language and segment.",
  },
  {
    icon: "/images/quality-limitations/icons/compare-period.svg",
    title: "Period",
    description: "The same timeframe, read as of the same date.",
  },
];

/** Section 09 — Comparing fairly (Four things must match before you compare) */
export default function ComparingFairly() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Comparing fairly</span>
            </p>
            <SplitText
              as="h2"
              text="Four things must match before you compare"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[780px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Two numbers are only comparable when their foundations line up.
              When they don’t, the honest answer is “not comparable.”
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[20px] border border-[#DCE8E8] bg-white sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {CRITERIA.map((item, idx) => (
              <div
                key={item.title}
                className={`flex min-h-[200px] flex-col px-[26px] py-[34px] ${
                  idx < CRITERIA.length - 1
                    ? "border-b border-[#DCE8E8] lg:border-b-0 lg:border-r"
                    : ""
                }`}
              >
                <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[11px] bg-[#E2F7F4]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={21}
                    height={21}
                    unoptimized
                    className="size-[21px]"
                  />
                </span>
                <h3 className="mt-4 text-[19px] font-bold leading-[20.52px] tracking-[-0.018em] text-[#0C2E30]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[21.7px] text-[#51696B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
