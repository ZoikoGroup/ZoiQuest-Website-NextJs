import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const HYPOTHESES = [
  {
    icon: "/images/explain-visibility-changes/icons/hyp-page.svg",
    title: "Page",
  },
  {
    icon: "/images/explain-visibility-changes/icons/hyp-query.svg",
    title: "Query",
  },
  {
    icon: "/images/explain-visibility-changes/icons/hyp-crawl.svg",
    title: "Crawl",
  },
  {
    icon: "/images/explain-visibility-changes/icons/hyp-demand.svg",
    title: "Demand",
  },
  {
    icon: "/images/explain-visibility-changes/icons/hyp-serp.svg",
    title: "Results page",
  },
  {
    icon: "/images/explain-visibility-changes/icons/hyp-ai.svg",
    title: "AI answer",
  },
];

function HypothesisCard({
  item,
  delay,
}: {
  item: (typeof HYPOTHESES)[number];
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="flex h-[94px] items-center gap-4 rounded-[20px] border border-dashed border-[#9FB6B8] bg-white px-6 py-[22px]">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
          <Image
            src={item.icon}
            alt=""
            width={22}
            height={22}
            unoptimized
            className="size-[22px]"
          />
        </span>
        <span className="flex-1 text-[19px] font-bold leading-[24.23px] text-[#07282C]">
          {item.title}
        </span>
        <span className="inline-flex h-[22px] shrink-0 items-center rounded-[6px] bg-[#FFF6E0] px-2 py-1 text-[11px] font-bold uppercase leading-[14.02px] tracking-[0.06em] text-[#8F6209]">
          Hypothesis
        </span>
      </div>
    </Reveal>
  );
}

/** Section 08 — HYPOTHESES (Six places to look, none of them proven) */
export default function Hypotheses() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[863px] flex-col items-center gap-[14.9px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Possible explanations
            </p>
            <SplitText
              as="h2"
              text="Six places to look, none of them proven"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[760px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Each is a lead to check against source evidence. None is stated as
              the actual
              <br className="hidden md:inline" /> cause.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-5 lg:mt-16">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HYPOTHESES.slice(0, 3).map((item, i) => (
              <HypothesisCard key={item.title} item={item} delay={i * 70} />
            ))}
          </div>

          <Reveal delay={140}>
            <div className="flex flex-col items-center justify-center gap-1 rounded-[20px] bg-[#07282C] p-[26px] text-center">
              <p className="text-[24px] font-bold leading-[30.6px] text-white">
                Observed change
              </p>
              <p className="text-[14px] leading-[17.85px] text-[#7FF0E4]">
                Cause: unknown until corroborated
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HYPOTHESES.slice(3).map((item, i) => (
              <HypothesisCard key={item.title} item={item} delay={i * 70} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
