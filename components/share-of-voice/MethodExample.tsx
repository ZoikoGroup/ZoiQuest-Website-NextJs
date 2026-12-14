import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";

/** Section 5 — A method example (Ten out of fifty, with the working shown) */
export default function MethodExample() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal className="min-w-0">
            <div className="flex flex-col items-start gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#5BE3D6]">
                / A method example
              </p>
              <SplitText
                as="h2"
                text="Ten out of fifty, with the working shown"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-white/80 sm:text-[20px] sm:leading-[32px]">
                A hypothetical category has 50 eligible appearances under one
                frozen query universe. A hypothetical brand has 10.
              </p>
              <span className="mt-2 inline-flex rounded-full bg-[#00C8B8] px-3.5 py-[7px] text-xs font-bold uppercase tracking-[0.08em] text-[#07282C]">
                Specimen · illustrative only · not live data
              </span>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-[28px] border border-white/14 bg-[#133236] p-7 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-5xl font-bold leading-none text-white sm:text-[64px]">
                    10
                  </span>
                  <span className="text-[13.3px] text-white/75">
                    brand appearances
                  </span>
                </div>

                <span className="text-3xl text-[#00C8B8] sm:text-[36px]">÷</span>

                <div className="flex flex-col items-center gap-1">
                  <span className="text-5xl font-bold leading-none text-white sm:text-[64px]">
                    50
                  </span>
                  <span className="text-[13.3px] text-white/75">
                    eligible appearances
                  </span>
                </div>

                <span className="text-3xl text-[#00C8B8] sm:text-[36px]">=</span>

                <div className="flex flex-col items-center gap-1">
                  <span className="text-5xl font-bold leading-none text-[#00C8B8] sm:text-[64px]">
                    20%
                  </span>
                  <span className="text-[13.3px] text-white/75">
                    simple, unweighted
                  </span>
                </div>
              </div>

              <p className="mt-6 border-t border-white/18 pt-4 text-sm leading-6 text-white/70">
                Invented teaching numbers. Multi-entity AI mentions and weighted
                share use different formulas and may not sum to 100%.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16">
          <Reveal delay={80}>
            <div className="relative h-[240px] overflow-hidden rounded-[28px] bg-[#0B3D44] sm:h-[280px]">
              <Image
                src={`${IMG}example-performance-charts.webp`}
                alt="Performance charts on a laptop"
                fill
                sizes="(max-width: 640px) 100vw, 610px"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={160}>
            <div className="relative h-[240px] overflow-hidden rounded-[28px] bg-[#0B3D44] sm:h-[280px]">
              <Image
                src={`${IMG}example-code-screen.webp`}
                alt="Code on a screen"
                fill
                sizes="(max-width: 640px) 100vw, 610px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
