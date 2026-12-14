import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const KINDS = [
  {
    icon: "/images/quality-limitations/icons/limit-sampling.svg",
    title: "Sampling limits",
    description:
      "A sample describes itself, not the whole population — so a figure is read within the sample it came from.",
  },
  {
    icon: "/images/quality-limitations/icons/limit-coverage.svg",
    title: "Coverage gaps",
    description:
      "Some markets, languages or sources simply aren’t assessed, and those gaps are shown rather than filled with zeros.",
  },
  {
    icon: "/images/quality-limitations/icons/limit-thresholds.svg",
    title: "Thresholds",
    description:
      "Anonymization and row limits hide small counts, so low-volume segments can be withheld by design.",
  },
  {
    icon: "/images/quality-limitations/icons/limit-latency.svg",
    title: "Lag & latency",
    description:
      "Observations can trail the events they describe; the as-of date keeps that honest.",
  },
  {
    icon: "/images/quality-limitations/icons/limit-method.svg",
    title: "Method change",
    description:
      "A version change can create an artificial step in a series — so revisions are marked, not smoothed.",
  },
  {
    icon: "/images/quality-limitations/icons/limit-ambiguity.svg",
    title: "Ambiguity",
    description:
      "Some inputs are genuinely uncertain to classify, and are labeled uncertain rather than forced.",
  },
];

/** Section 10 — Where limits come from (The kinds of limitation we name) */
export default function LimitationKinds() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Where limits come from</span>
            </p>
            <SplitText
              as="h2"
              text="The kinds of limitation we name"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[792px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Limits aren’t failures — they’re facts about a measurement. Naming
              their type is what lets you work with them.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 border-t-2 border-[#0C2E30] lg:mt-16">
          {KINDS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 50}>
              <div className="flex flex-col gap-3 border-b border-[#DCE8E8] py-[26px] lg:flex-row lg:items-center lg:gap-8">
                <div className="flex shrink-0 items-center gap-3.5 lg:w-[280px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] shrink-0"
                  />
                  <h3 className="text-[20px] font-bold leading-[26px] text-[#0C2E30]">
                    {item.title}
                  </h3>
                </div>

                <p className="text-[16px] leading-[25.6px] text-[#284648]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
