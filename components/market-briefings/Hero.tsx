import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 01 — HERO (Market briefings. Trends, with their context.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3D44] lg:rounded-b-[48px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(7, 40, 44, 0.97) 0%, rgba(7, 40, 44, 0.88) 50%, rgba(7, 40, 44, 0.55) 100%)",
      }}
    >
      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[115px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,658fr)_minmax(0,518fr)] lg:gap-10 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[22px] w-1 shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[20.49px] tracking-[0.22em] text-[#00C8B8] min-[1400px]:text-[15px]">
                Research &amp; insights
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-4 text-[40px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[58px] xl:text-[66px] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px] min-[1400px]:tracking-[-2.52px]"
              style={{ animationDelay: "90ms" }}
            >
              <span>Market briefings.</span>
              <br />
              <span className="text-[#00C8B8]">
                Trends, with their
                <br />
                context.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 text-[16px] font-normal leading-[1.6] text-[#C9DADB] xl:text-[17.5px] min-[1400px]:text-[19px] min-[1400px]:leading-[30.4px]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Short briefings on search and AI trends by country, language and
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                category. Each one says what was observed, where, when, from
                which
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                source, and how sure we are. Interpretation is always kept apart
                from
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">the data.</span>
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#topics"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>See briefing topics</span>
                <Image
                  src="/images/market-briefings/icons/hero-arrow.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#how-to-read"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[16px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15"
              >
                <span>How to read a briefing</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[518/373] w-full overflow-hidden rounded-[32px]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/market-briefings/hero-briefings.webp"
              alt="Person researching search and AI market trends on a laptop"
              fill
              priority
              sizes="(min-width: 1400px) 518px, (min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
