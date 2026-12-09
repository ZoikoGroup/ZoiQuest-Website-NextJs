import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/market-demand/icons/";

/** Section 1 — Hero (Market & Authority / Market Demand) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#07282C] lg:rounded-b-[80px]">
      <div aria-hidden="true" className="absolute inset-0 bg-[#0A3A40]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(134deg, rgba(7, 40, 44, 0.94) 0%, rgba(10, 58, 64, 0.82) 45%, rgba(10, 58, 64, 0.42) 100%)",
        }}
      />

      <div className={`relative z-10 ${CONTAINER} py-16 sm:py-20 lg:py-[114px]`}>
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_580px] xl:gap-8">
          <div className="flex min-w-0 flex-col items-start gap-5">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#5BE3D6]">
              Market &amp; Authority / Market Demand
            </p>

            <h1
              className="animate-zq-fade-up text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px] lg:leading-[74.88px]"
              style={{ animationDelay: "120ms" }}
            >
              Explore market demand with the{" "}
              <span className="text-[#00C8B8]">context that matters.</span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[585px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "220ms" }}
            >
              Understand how demand signals can vary by territory and time.
              Source, topic definition, language, collection period and
              measurement method determine how any pattern should be read.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 pt-1"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="#method"
                className="inline-flex items-center gap-[9px] rounded-full bg-[#00C8B8] px-6 py-3.5 text-base font-semibold leading-[25.6px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore the Methodology</span>
                <Image
                  src={`${ICON}arrow-dark.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex items-center rounded-full border border-white/35 bg-white/12 px-6 py-3.5 text-base font-semibold leading-[25.6px] text-white backdrop-blur-[4px] transition-colors hover:bg-white/20"
              >
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative w-full max-w-[580px] rounded-[24px] bg-white px-6 pb-6 pt-8 shadow-[0_30px_70px_0_rgba(0,0,0,0.35)] sm:px-7"
            style={{ animationDelay: "180ms" }}
          >
            <span className="absolute -top-3 left-6 rounded-full bg-[#00C8B8] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-[#07282C]">
              Specimen · not a measurement
            </span>

            <div className="w-full">
              <Image
                src={`${ICON}hero-chart.svg`}
                alt="Hypothetical index chart, specimen only"
                width={524}
                height={242}
                unoptimized
                className="h-auto w-full"
              />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <span className="inline-block h-1 w-6 border-t-4 border-[#10535A]" />
                <span className="text-[13px] text-[#07282C]">
                  Observed (hypothetical)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-1 w-6 border-t-4 border-dashed border-[#00C8B8]" />
                <span className="text-[13px] text-[#07282C]">
                  Forecast scenario
                </span>
              </div>
            </div>

            <p className="mt-3.5 text-xs leading-[18px] text-[#4A5F62]">
              Hypothetical, normalised values. Not search counts or validated
              demand. Illustration only, not a measurement from a live ZoiQuest
              service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
