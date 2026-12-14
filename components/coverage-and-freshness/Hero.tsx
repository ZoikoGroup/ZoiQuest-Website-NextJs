import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 02 — HERO (Coverage & Freshness) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] lg:rounded-b-[80px]"
      style={{
        background:
          "radial-gradient(90% 95% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 65% at 78% 35%, rgba(91, 227, 214, 0.14) 0%, rgba(91, 227, 214, 0) 100%)",
        }}
      />

      <div className={`${CONTAINER} relative py-16 sm:py-20 lg:py-[114px]`}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-10 xl:grid-cols-[1fr_540px] xl:gap-[60px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-3.5">
              <span className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]" />
              <p className="text-[14px] font-bold uppercase leading-[17.85px] tracking-[0.2em] text-[#5BE3D6]">
                Data &amp; Trust / Data Confidence
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-6 text-[44px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl xl:text-[72px] xl:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              Coverage &amp;
              <br />
              <span className="text-[#00C8B8]">Freshness</span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[615px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              Coverage varies by market, language and source. Review the
              published scope and update dates before relying on any visibility
              comparison.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#directory"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-base font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>See the directory</span>
                <Image
                  src="/images/coverage-and-freshness/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-base font-semibold leading-none text-white transition-colors hover:bg-white/[0.14]"
              >
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[540/469] w-full overflow-hidden rounded-[28px] border border-white/[0.18] shadow-[0_24px_70px_0_rgba(6,42,46,0.35)] xl:h-[469px] xl:w-[540px]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/coverage-and-freshness/hero-specimen.png"
              alt="Illustrative local search specimen with map pins and a result list"
              fill
              priority
              sizes="(min-width: 1280px) 540px, (min-width: 1024px) 440px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
