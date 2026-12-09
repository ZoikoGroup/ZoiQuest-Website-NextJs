import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICONS = "/images/market-demand/icons/";

const GATES = [
  {
    icon: `${ICONS}gate-taxonomy.svg`,
    title: "Topic taxonomy",
    text: "Same universe and version",
  },
  {
    icon: `${ICONS}gate-territory.svg`,
    title: "Territory",
    text: "Same level and approved coverage",
  },
  {
    icon: `${ICONS}gate-language.svg`,
    title: "Language",
    text: "Compatible query language",
  },
  {
    icon: `${ICONS}gate-class.svg`,
    title: "Observation class",
    text: "Measured with measured",
  },
  {
    icon: `${ICONS}gate-source.svg`,
    title: "Source and unit",
    text: "Same population and units",
  },
  {
    icon: `${ICONS}gate-period.svg`,
    title: "Period and cadence",
    text: "Aligned boundaries",
  },
  {
    icon: `${ICONS}gate-baseline.svg`,
    title: "Baseline",
    text: "Same reference and scaling",
  },
  {
    icon: `${ICONS}gate-freshness.svg`,
    title: "Freshness, sample, rights",
    text: "Licensed and complete enough",
  },
  {
    icon: `${ICONS}gate-version.svg`,
    title: "Method revision",
    text: "Matching metric version",
  },
] as const;

export default function ComparabilityGate() {
  return (
    <section className="bg-[#07282C] py-20 text-white lg:py-24">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <div className="text-[13px] font-bold tracking-[0.04em] text-[#5BE3D6]">
              <span className="text-[#00C8B8]">/</span> Comparability gate
            </div>
          </Reveal>
          <SplitText
            as="h2"
            text="Nine things must line up before two views are compared"
            className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-5 max-w-[660px] text-[16px] leading-[1.6] text-white/80 sm:text-[17px]">
              If any one fails, the combined chart or ranking is blocked, and the
              mismatch is explained.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GATES.map((gate, i) => (
            <Reveal key={gate.title} delay={0.04 * i}>
              <div className="flex h-full items-center gap-3 rounded-[16px] border border-white/16 bg-white/7 px-5 py-[18px]">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[#00C8B8]/14">
                  <Image
                    src={gate.icon}
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-bold leading-[1.35] text-white">
                    {gate.title}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] leading-[1.4] text-white/75">
                    {gate.text}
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
