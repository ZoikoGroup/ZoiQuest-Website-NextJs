import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 09 — Fair comparisons (We only compare like with like) */
export default function FairComparisons() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[410px_1fr] lg:gap-10 min-[1400px]:grid-cols-[528px_648px] min-[1400px]:justify-between">
          <Reveal>
            <div className="relative aspect-[528/422] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/market-briefings/fair-comparisons.webp"
                alt="Comparing markets only when source, units, definitions, window, and collection method match"
                fill
                sizes="(min-width: 1400px) 528px, (min-width: 1024px) 410px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Fair comparisons
              </p>

              <SplitText
                as="h2"
                text="We only compare like with like"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[42px] lg:leading-[48px] xl:text-[45px] min-[1400px]:text-[48px] min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[15.5px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
                <span className="xl:whitespace-nowrap">
                  Two markets are compared only when the source, units,
                  definitions, time window
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  and collection method all match. Otherwise the briefing says
                  why it can&apos;t compare
                </span>
                <br className="hidden xl:inline" /> them.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-[16px] border border-[#F2C9B5] bg-[#FCEDE4] px-5 py-[19px]">
                <Image
                  src="/images/market-briefings/icons/diff-icon.svg"
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="mt-0.5 size-5 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[16px] font-bold leading-[21.86px] text-[#5C2408]">
                    Comparison not available
                  </p>
                  <p className="mt-0.5 text-[14px] leading-[21px] text-[#7A3A1A]">
                    <span className="min-[1400px]:whitespace-nowrap">
                      [COUNTRY A] uses category v2 and [COUNTRY B] uses v3. The
                      definitions differ, so the
                    </span>
                    <br className="hidden min-[1400px]:inline" /> figures
                    can&apos;t be compared.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[13px] leading-[17.76px] text-[#51696B]">
                Example message. It isn&apos;t based on real data.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
