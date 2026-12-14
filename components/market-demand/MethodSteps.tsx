import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICONS = "/images/market-demand/icons/";

const STEPS = [
  {
    num: "01",
    icon: `${ICONS}method-collect.svg`,
    title: "Collect",
    text: "From a named, rights-cleared source.",
  },
  {
    num: "02",
    icon: `${ICONS}method-normalise.svg`,
    title: "Normalise",
    text: "To a declared baseline and unit.",
  },
  {
    num: "03",
    icon: `${ICONS}method-qualify.svg`,
    title: "Qualify",
    text: "Check coverage, sample and rights.",
  },
  {
    num: "04",
    icon: `${ICONS}method-interpret.svg`,
    title: "Interpret",
    text: "With limits stated.",
  },
] as const;

export default function MethodSteps() {
  return (
    <section id="method" className="bg-[#07282C] py-20 text-white lg:py-24">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[740px] text-center">
          <Reveal>
            <div className="text-[13px] font-bold tracking-[0.04em] text-[#5BE3D6]">
              <span className="text-[#00C8B8]">/</span> Method
            </div>
          </Reveal>
          <SplitText
            as="h2"
            text="Collect, normalise, qualify, interpret"
            className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.6] text-white/80 sm:text-[17px]">
              No hidden formulas. A reader can see each step and what it assumes.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-3">
          {STEPS.map((step, i) => (
            <div key={step.num} className="contents">
              <Reveal delay={0.06 * i} className="flex flex-1">
                <div className="relative flex w-full flex-col items-center gap-2.5 rounded-[24px] border border-white/18 bg-white/7 px-5 pb-6 pt-9 text-center">
                  <span className="absolute left-[17px] top-[13px] text-[13px] font-bold text-[#00C8B8]">
                    {step.num}
                  </span>
                  <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#00C8B8]/16">
                    <Image
                      src={step.icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                    />
                  </div>
                  <h3 className="mt-1 text-[16px] font-bold leading-[1.35] text-white">
                    {step.title}
                  </h3>
                  <p className="text-[13.3px] leading-[1.5] text-white/72">
                    {step.text}
                  </p>
                </div>
              </Reveal>
              {i < STEPS.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="hidden shrink-0 items-center justify-center lg:flex"
                >
                  <Image
                    src={`${ICONS}method-arrow.svg`}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                  />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
