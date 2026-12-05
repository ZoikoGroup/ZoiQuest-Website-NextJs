import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 14 — CTA (Choose where to go from here) */
export default function Cta() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Next step
            </p>
            <SplitText
              as="h2"
              text="Choose where to go from here"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-3">
          {/* Card 1 — Dark with bg photo */}
          <Reveal delay={0}>
            <Link
              href="/#keyword-research"
              className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[24px] border border-[#07282C] bg-[#07282C] p-8"
            >
              <Image
                src="/images/identify-keyword-gaps/cta-card-bg.png"
                alt=""
                fill
                sizes="(min-width: 1024px) 397px, 100vw"
                className="pointer-events-none object-cover"
              />

              <div className="relative z-10 flex flex-1 flex-col">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#00C8B8]/[0.16]">
                  <Image
                    src="/images/identify-keyword-gaps/icons/cta-search.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>

                <h3 className="mt-4 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-white">
                  Explore Keyword Research
                </h3>
                <p className="mt-3.5 text-[15px] leading-6 text-white/80">
                  See what the platform offers for topic and
                  <br className="hidden min-[1400px]:inline" /> intent research.
                </p>

                <div className="mt-auto pt-8">
                  <span className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors group-hover:bg-[#19DAC9]">
                    <span>Explore the platform</span>
                    <Image
                      src="/images/identify-keyword-gaps/icons/arrow-dark.svg"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px]"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Card 2 — White */}
          <Reveal delay={80}>
            <Link
              href="/#data-methodology"
              className="group flex h-full min-h-[340px] flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-8"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                <Image
                  src="/images/identify-keyword-gaps/icons/cta-methodology.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>

              <h3 className="mt-4 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                Review Data Methodology
              </h3>
              <p className="mt-3.5 text-[15px] leading-6 text-[#4A5F62]">
                Read how sources, dates, samples and rights
                <br className="hidden min-[1400px]:inline" /> are handled.
              </p>

              <div className="mt-auto pt-8">
                <span className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#10535A] px-[29px] text-[16px] font-semibold leading-none text-white transition-colors group-hover:bg-[#0D464C]">
                  <span>Review methodology</span>
                  <Image
                    src="/images/identify-keyword-gaps/icons/arrow-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Card 3 — White with outline button */}
          <Reveal delay={160}>
            <Link
              href="/#book-demo"
              className="group flex h-full min-h-[340px] flex-col rounded-[24px] border border-[#DCE8E8] bg-white p-8"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                <Image
                  src="/images/identify-keyword-gaps/icons/cta-team.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>

              <h3 className="mt-4 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                Talk to the team
              </h3>
              <p className="mt-3.5 text-[15px] leading-6 text-[#4A5F62]">
                Book a demo with a staffed team to see what
                <br className="hidden min-[1400px]:inline" /> applies to you.
              </p>

              <div className="mt-auto pt-8">
                <span className="inline-flex h-14 items-center gap-2.5 rounded-full border border-[#DCE8E8] bg-white px-[29px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors group-hover:border-[#0A766F]/40">
                  <span>Book a demo</span>
                  <Image
                    src="/images/identify-keyword-gaps/icons/arrow-dark.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
