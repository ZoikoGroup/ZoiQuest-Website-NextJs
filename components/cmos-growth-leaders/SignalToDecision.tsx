import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    num: "01",
    icon: "/images/cmos-growth-leaders/icons/loop-see.svg",
    title: "See",
    text: (
      <>
        The shift across search and
        <br className="hidden sm:inline" /> AI, in one view.
      </>
    ),
  },
  {
    num: "02",
    icon: "/images/cmos-growth-leaders/icons/loop-understand.svg",
    title: "Understand",
    text: (
      <>
        The evidence behind it, and
        <br className="hidden sm:inline" /> its limits.
      </>
    ),
  },
  {
    num: "03",
    icon: "/images/cmos-growth-leaders/icons/loop-prioritize.svg",
    title: "Prioritize",
    text: (
      <>
        Where to focus, with
        <br className="hidden sm:inline" /> uncertainty shown.
      </>
    ),
  },
  {
    num: "04",
    icon: "/images/cmos-growth-leaders/icons/loop-decide.svg",
    title: "Decide",
    text: (
      <>
        A recorded, defensible
        <br className="hidden sm:inline" /> choice.
      </>
    ),
  },
  {
    num: "05",
    icon: "/images/cmos-growth-leaders/icons/loop-revisit.svg",
    title: "Revisit",
    text: (
      <>
        Check it against new
        <br className="hidden sm:inline" /> evidence later.
      </>
    ),
  },
];

/** Section 5 — The executive workflow (From a signal to a decision you can defend) */
export default function SignalToDecision() {
  return (
    <section className="relative w-full overflow-hidden bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[14.9px] pt-[2.5px]">
            <Eyebrow tone="dark">The executive workflow</Eyebrow>
            <SplitText
              as="h2"
              text="From a signal to a decision you can defend"
              className="text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="max-w-[798px] pt-[1.1px] text-lg leading-7 text-[#BFE0DC] sm:text-[20px] sm:leading-[32px]">
              Fast enough for a leadership meeting, honest enough for the board.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <Reveal key={step.num} delay={index * 90} className="h-full">
              <div className="relative flex h-full flex-col gap-[5.3px] rounded-[18px] border border-white/13 bg-white/5 p-[22px] transition-all duration-300 hover:-translate-y-1 hover:border-[#00C8B8]/40 hover:bg-white/[0.08]">
                <div className="flex items-start justify-between">
                  <div className="flex size-[42px] items-center justify-center rounded-[12px] bg-[#00C8B8]/16">
                    <Image
                      src={step.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5"
                    />
                  </div>
                  <span className="text-[13px] font-bold leading-[20.8px] text-[#5E8A86]">
                    {step.num}
                  </span>
                </div>

                <h3 className="pt-[8.7px] text-base font-bold leading-[17.28px] tracking-[-0.018em] text-white">
                  {step.title}
                </h3>
                <p className="text-[13.5px] leading-[21.6px] text-[#BFE0DC]">
                  {step.text}
                </p>

                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-[15px] top-1/2 h-[2px] w-[14px] -translate-y-1/2 bg-white/20"
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
