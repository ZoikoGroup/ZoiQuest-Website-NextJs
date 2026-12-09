import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 08 — What a metric means (A number comes with its definition) */
export default function MetricDefinition() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/data-methodology/metric-charts.png"
                alt="Charts on a laptop"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
                / What a metric means
              </p>
              <SplitText
                as="h2"
                lines={["A number comes with its", "definition"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[580px] text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
                Unit, counting rule, denominator, date and time, market,
                surface, sampling and exclusions. If one is unknown, the figure
                says so.
              </p>

              <div className="mt-10 flex items-center gap-3.5 rounded-[18px] border border-[#00C8B8] bg-[#00C8B8]/[0.12] px-6 py-[19px]">
                <Image
                  src="/images/data-methodology/icons/metric-info.svg"
                  alt=""
                  width={26}
                  height={26}
                  unoptimized
                  className="size-[26px] shrink-0"
                />
                <p className="text-[15px] font-semibold leading-[22.5px] text-white">
                  A share, a rate or a trend needs a stated denominator.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
