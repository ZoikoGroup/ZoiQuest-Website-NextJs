import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CHECKS = [
  {
    icon: "/images/compare-countries/icons/gate-rights.svg",
    title: "Rights",
    text: "Is this data allowed in this use?",
  },
  {
    icon: "/images/compare-countries/icons/gate-data.svg",
    title: "Data present",
    text: "Is there eligible data on both sides?",
  },
  {
    icon: "/images/compare-countries/icons/gate-sample.svg",
    title: "Sample equivalence",
    text: "Are the samples alike enough?",
  },
  {
    icon: "/images/compare-countries/icons/gate-method.svg",
    title: "Method version",
    text: "Was the same method used?",
  },
];

/** Section 05 — GATE FORK (Four checks decide whether a chart appears) */
export default function GateFork() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / The comparison gate
            </p>
            <SplitText
              as="h2"
              text="Four checks decide whether a chart appears"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[740px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
              Only a selection that passes every check is shown. Anything else
              gets a plain
              <br className="hidden md:inline" /> explanation instead of a
              chart.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {CHECKS.map((item, i) => (
            <Reveal key={item.title} delay={i * 70} className="relative h-full">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[17px] top-1/2 hidden h-[2px] w-[18px] -translate-y-1/2 bg-[#00C8B8] lg:block"
                />
              )}
              <div className="flex h-full min-h-[179px] flex-col rounded-[22px] border border-white/[0.14] bg-[#133236] px-6 py-[27px]">
                <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[rgba(0,200,184,0.14)]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <h3 className="mt-3 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-white/75">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mt-12 lg:mt-16">
            <div
              aria-hidden="true"
              className="mx-auto hidden h-[30px] w-[620px] rounded-t-[20px] border-x-2 border-t-2 border-[#00C8B8] lg:block"
            />
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="flex min-h-[105px] items-center gap-4 rounded-[20px] bg-[#00C8B8] px-[26px] py-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[rgba(7,40,44,0.12)]">
                  <Image
                    src="/images/compare-countries/icons/gate-pass.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    All four pass
                  </h3>
                  <p className="text-[15px] leading-6 text-[#07282C]/85">
                    An evidence table appears, with any chart beside it.
                  </p>
                </div>
              </div>

              <div className="flex min-h-[105px] items-center gap-4 rounded-[20px] border border-dashed border-[#F6D28A] px-[26px] py-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[rgba(246,210,138,0.14)]">
                  <Image
                    src="/images/compare-countries/icons/gate-fail.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                    Any one fails
                  </h3>
                  <p className="text-[15px] leading-6 text-white/80">
                    No chart. A reason is shown, with a way to adjust the scope.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
