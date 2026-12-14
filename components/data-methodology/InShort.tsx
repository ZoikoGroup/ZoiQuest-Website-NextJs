import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 03 — In short (Evidence is collected, standardised, interpreted and caveated) */
export default function InShort() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/data-methodology/in-short-desk.png"
                alt="Person working at a desk"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / In short
              </p>
              <SplitText
                as="h2"
                lines={[
                  "Evidence is collected,",
                  "standardised, interpreted",
                  "and caveated",
                ]}
                className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[540px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                This page describes a proposed method. It explains how a signal
                is made meaningful, and where its meaning stops.
              </p>

              <div className="mt-10 flex items-start gap-3.5 rounded-[18px] border border-[#00C8B8] bg-[#E0F4F1] px-6 py-[19px]">
                <Image
                  src="/images/data-methodology/icons/in-short-info.svg"
                  alt=""
                  width={26}
                  height={26}
                  unoptimized
                  className="mt-0.5 size-[26px] shrink-0"
                />
                <p className="text-[15px] font-semibold leading-[22.5px] text-[#07282C]">
                  The process described is a product-design proposal pending
                  verified operational evidence. It does not confirm a live
                  source, coverage or accuracy.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
