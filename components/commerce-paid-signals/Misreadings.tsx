import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CheckCircleIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const MYTHS = [
  { myth: "Appearing means selling", reality: "observed visibility isn't proof of sales, uplift or return." },
  { myth: "Paid presence reveals spend", reality: "seeing an ad surface tells you nothing about its cost, budget or reach." },
  { myth: "An AI mention is a transaction", reality: "a generative mention is not a feed impression or a purchase." },
];

/** Section 9 — Read it honestly (what commerce signals can't prove) */
export default function Misreadings() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Read it honestly"
          title="What commerce signals can't prove"
          intro="Common leaps — and what an observation really means."
        />
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16">
          {MYTHS.map((m, i) => (
            <Reveal key={m.myth} delay={i * 80}>
              <div className="h-full rounded-[16px] border border-[#DCE8E8] bg-white px-6 py-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-[#466B6F]">
                  <CheckCircleIcon className="size-4 shrink-0 text-[#0C2E30]" />
                  <span className="line-through decoration-[#466B6F]">
                    <span className="sr-only">Myth: </span>
                    {m.myth}
                  </span>
                </p>
                <p className="mt-3 text-sm leading-[22px] text-[#2F4F52]">
                  <strong className="font-semibold text-[#0C2E30]">Reality:</strong> {m.reality}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
