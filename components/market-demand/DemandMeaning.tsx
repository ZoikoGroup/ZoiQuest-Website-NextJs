import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/market-demand/";
const ICON = "/images/market-demand/icons/";

/** Section 2 — What market demand means (Interest in a place and a period, not a market size) */
export default function DemandMeaning() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / What market demand means
              </p>
              <SplitText
                as="h2"
                text="Interest in a place and a period, not a market size"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-4 rounded-[32px] bg-[#10535A] p-8 sm:p-11">
              <div className="pb-1">
                <Image
                  src={`${ICON}meaning-signal.svg`}
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                  className="size-10"
                />
              </div>
              <p className="text-xl font-semibold leading-[1.35] text-white sm:text-[26px] sm:leading-[35.1px]">
                Market demand signals describe observed or estimated interest in
                a topic, product or category within a defined place and period.
              </p>
              <p className="border-t border-white/20 pt-3.5 text-[15px] text-white/75">
                Interest is not a verified total market size.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="relative mt-12 h-[280px] overflow-hidden rounded-[28px] bg-[#0B3D44] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[409px] lg:mt-16">
            <Image
              src={`${IMG}demand-shelves-shop.webp`}
              alt="Shelves in a shop representing product demand"
              fill
              sizes="(max-width: 1440px) 100vw, 1240px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
