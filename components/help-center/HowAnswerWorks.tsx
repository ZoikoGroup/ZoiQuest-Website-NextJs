import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/help-center/";
const ICON = "/images/help-center/icons/";

export default function HowAnswerWorks() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / How help works
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="From symptom to a fix you can check"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[522px] text-[17px] leading-[1.65] text-[#B7CCCD]">
              Every answer follows the same path, so you always know whether it
              applies to you and where to go if it doesn&apos;t work.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-8 xl:grid-cols-[minmax(0,806px)_1fr]">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
            <Reveal className="lg:col-start-1 lg:row-start-1">
              <div className="flex h-full min-h-[168px] flex-col justify-between rounded-[16px] border border-[#1E4448] bg-[#133236] p-[23px]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#1B4A4F]">
                    <Image
                      src={`${ICON}step-describe.svg`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[14px] font-bold text-[#7FA3A5]">
                    01
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-[19px] font-bold text-white">
                    Describe it
                  </h3>
                  <p className="mt-0.5 text-[15px] leading-[1.5] text-[#B7CCCD]">
                    Pick the symptom in plain words.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-start-2 lg:row-start-1">
              <div className="flex h-full min-h-[168px] flex-col justify-between rounded-[16px] border border-[#1E4448] bg-[#133236] p-[23px]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#1B4A4F]">
                    <Image
                      src={`${ICON}step-applies.svg`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[14px] font-bold text-[#7FA3A5]">
                    02
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-[19px] font-bold text-white">
                    Check it applies
                  </h3>
                  <p className="mt-0.5 text-[15px] leading-[1.5] text-[#B7CCCD]">
                    Version, role, plan and region.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="lg:col-start-3 lg:row-span-2 lg:row-start-1"
            >
              <div className="flex h-full flex-col justify-between rounded-[16px] border border-[#1E4448] bg-[#133236] p-[23px]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#1B4A4F]">
                    <Image
                      src={`${ICON}step-safe.svg`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[14px] font-bold text-[#7FA3A5]">
                    03
                  </span>
                </div>
                <div className="mt-8 lg:mt-0">
                  <h3 className="text-[19px] font-bold text-white">
                    Try safe steps
                  </h3>
                  <p className="mt-0.5 text-[15px] leading-[1.5] text-[#B7CCCD]">
                    Read-only checks before any change.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-start-1 lg:row-start-2">
              <div className="flex h-full min-h-[168px] flex-col justify-between rounded-[16px] border border-[#1E4448] bg-[#133236] p-[23px]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#1B4A4F]">
                    <Image
                      src={`${ICON}step-confirm.svg`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[14px] font-bold text-[#7FA3A5]">
                    04
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-[19px] font-bold text-white">
                    Confirm it worked
                  </h3>
                  <p className="mt-0.5 text-[15px] leading-[1.5] text-[#B7CCCD]">
                    A clear sign of success, or failure.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16} className="lg:col-start-2 lg:row-start-2">
              <div className="flex h-full min-h-[168px] flex-col justify-between rounded-[16px] border border-[#10535A] bg-[#10535A] p-[23px]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white/14">
                    <Image
                      src={`${ICON}step-stuck.svg`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[14px] font-bold text-[#B7E4DF]">
                    05
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="text-[19px] font-bold text-white">
                    Still stuck?
                  </h3>
                  <p className="mt-0.5 text-[15px] leading-[1.5] text-[#D2E6E6]">
                    A verified support route, never a dead end.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <div className="relative h-[300px] w-full overflow-hidden rounded-[20px] border border-[#1E4448] bg-[#133236] xl:h-[351px]">
              <Image
                src={`${IMG}how-it-works.webp`}
                alt="Support flow from symptom checks to a verified support route"
                fill
                sizes="(max-width: 1280px) 100vw, 402px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
