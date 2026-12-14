import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 09 — Attribution (Credit travels with the output) */
export default function Attribution() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[440px_1fr] lg:gap-10 min-[1400px]:grid-cols-[588px_588px] min-[1400px]:justify-between">
          <Reveal>
            <div className="relative aspect-[588/470] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/data-rights-and-licensing/attribution.png"
                alt="Preserving required attribution across shared views and exports"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Attribution
              </p>

              <SplitText
                as="h2"
                lines={["Credit travels with the", "output"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl xl:text-[42px] xl:leading-[48px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />

              <p className="mt-4 text-[13.5px] leading-[23px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[15.5px] min-[1400px]:leading-[27px] min-[1400px]:tracking-[-0.01em]">
                <span className="xl:whitespace-nowrap">
                  Where a source requires credit, it&apos;s shown alongside the
                  result, and it
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  should stay on exports and shared views. Wording is published
                  only after
                </span>
                <br className="hidden xl:inline" /> provenance review.
              </p>

              <div className="mt-6 rounded-[16px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[23px]">
                <p className="text-[12px] font-bold leading-[16.39px] tracking-[0.12em] text-[#51696B]">
                  CREDIT LINE · SPECIMEN
                </p>

                <div className="mt-2.5 flex items-center gap-2.5">
                  <Image
                    src="/images/data-rights-and-licensing/icons/attr-icon.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <p className="text-[14px] font-semibold leading-[20.49px] text-[#0C2E30] min-[1400px]:text-[15px]">
                    Source: [PROVIDER] · [LICENSE] · retrieved [DATE]
                  </p>
                </div>

                <p className="mt-2.5 text-[11px] leading-[17.5px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[11.5px] min-[1400px]:leading-[17.76px] min-[1400px]:tracking-[-0.015em]">
                  <span className="xl:whitespace-nowrap">
                    If required credit is missing, the item says &ldquo;not
                    verified&rdquo; and an owner is asked to fix it, so it
                  </span>
                  <br className="hidden xl:inline" /> isn&apos;t released
                  without credit.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
