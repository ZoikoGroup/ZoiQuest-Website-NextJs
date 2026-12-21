import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";
const ICON = "/images/research-benchmarks/icons/";

const RULES = [
  {
    title: "Clear measure",
    description: "The thing counted, out of what, and what was excluded.",
    icon: "rule-measure.svg",
  },
  {
    title: "Honest sample",
    description: "Who was included, and no extrapolating beyond them.",
    icon: "rule-sample.svg",
  },
  {
    title: "Stated uncertainty",
    description: "Error ranges, or a plain note that they're unknown.",
    icon: "rule-uncertainty.svg",
  },
  {
    title: "Missing isn't zero",
    description: "Not observed, excluded and suppressed shown separately.",
    icon: "rule-missing.svg",
  },
  {
    title: "Fair comparisons",
    description: "Only like-for-like periods, providers and definitions.",
    icon: "rule-comparisons.svg",
  },
  {
    title: "AI terms kept apart",
    description:
      "Citations, mentions, referrals and impact aren't interchangeable.",
    icon: "rule-ai-terms.svg",
  },
  {
    title: "No false causes",
    description: "A difference doesn't prove what caused it.",
    icon: "rule-causes.svg",
  },
  {
    title: "Sensitivity checks",
    description: "How results change under other reasonable definitions.",
    icon: "rule-sensitivity.svg",
  },
  {
    title: "Full record",
    description:
      "Version, owner, reviewer, conflicts, license and corrections.",
    icon: "rule-record.svg",
  },
] as const;

export default function ResearchStandard() {
  return (
    <section
      id="research-standard"
      className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_526px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Our research standard
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Nine rules every published number follows" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 max-w-[660px] text-base leading-[1.6] text-[#4C6669]">
                If a result can&apos;t meet a rule, it gets qualified or left
                out. It isn&apos;t softened to look more certain.
              </p>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="relative h-[225px] w-full overflow-hidden rounded-[18px]">
              <Image
                src={`${IMG}standard-visual.webp`}
                alt="Editorial review verification checks for benchmark integrity"
                fill
                sizes="(max-width: 1024px) 100vw, 526px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RULES.map((rule, idx) => (
            <Reveal key={rule.title} delay={idx * 45}>
              <article className="flex h-full items-start gap-3.5 rounded-[16px] border border-[#DCE8E8] bg-white p-5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#E2F7F4]">
                  <Image
                    src={`${ICON}${rule.icon}`}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold leading-[1.3] text-[#0C2E30]">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.55] text-[#4C6669]">
                    {rule.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
