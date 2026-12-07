import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 12 — ENRICHMENT + RICH RESULT (Make product pages clear and consistent) */
export default function ProductDetailGuidance() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <div>
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Product detail guidance
              </p>
              <SplitText
                as="h2"
                lines={["Make product pages clear", "and consistent"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="mt-4 text-lg leading-[32px] text-[#4A5F62] sm:text-[20px]">
                Descriptive attributes, distinct variants, and price and stock
                <br className="hidden min-[1400px]:inline" /> that agree across
                your pages and feeds.
              </p>

              <div className="mt-10 flex items-start gap-4 rounded-[20px] bg-[#10535A] px-7 py-6 sm:items-center lg:mt-[84px]">
                <Image
                  src="/images/explore-commerce-demand/icons/enrichment-info.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="mt-0.5 h-[26px] w-[26px] shrink-0 sm:mt-0"
                />
                <p className="text-[16px] leading-[24px] text-white">
                  <strong className="font-bold">
                    Eligibility isn’t display.
                  </strong>{" "}
                  Meeting a guideline doesn’t guarantee a
                  <br className="hidden min-[1400px]:inline" /> rich result or
                  any search enhancement.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative h-[320px] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[460px]">
              <Image
                src="/images/explore-commerce-demand/enrichment-store-shelves.png"
                alt="Store shelves stocked with food and drink"
                fill
                sizes="(min-width: 1024px) 604px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
