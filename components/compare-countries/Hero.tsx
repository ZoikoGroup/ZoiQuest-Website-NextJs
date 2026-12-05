import Image from "next/image";
import Link from "next/link";

/** Section 02 — HERO (Compare countries.) */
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

      <div className="relative mx-auto max-w-[1440px] px-5 pt-20 sm:px-10 sm:pt-28 lg:px-[100px] lg:pt-[173px]">
        <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
          <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#8FE0D6]">
            Global discovery intelligence · Compare markets appropriately
          </p>

          <h1 className="animate-zq-fade-up mt-[19px] text-[40px] font-extrabold leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[72px] lg:leading-[73.44px]">
            <span className="text-white">Compare </span>
            <span className="text-[#00C8B8]">countries.</span>
          </h1>

          <p
            className="animate-zq-fade-up mt-[19px] max-w-[780px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
            style={{ animationDelay: "180ms" }}
          >
            Learn how eligible search and AI-discovery signals can differ
            <br className="hidden md:inline" /> across markets. Meaningful
            comparison depends on matched
            <br className="hidden md:inline" /> sources, periods, languages and
            methods, and clear disclosure of
            <br className="hidden md:inline" /> what is not covered.
          </p>

          <div
            className="animate-zq-fade-up mt-8 flex flex-wrap items-center justify-center gap-[14px]"
            style={{ animationDelay: "280ms" }}
          >
            <Link
              href="/#book-demo"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-transparent bg-[#00C8B8] px-[26px] text-base font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
            >
              <span>Book a Demo</span>
              <Image
                src="/images/compare-countries/icons/arrow-dark.svg"
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
            </Link>

            <Link
              href="#coverage-grid"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.12] px-[26px] text-base font-semibold leading-[25.6px] text-white backdrop-blur-[4px] transition-colors hover:bg-white/20"
            >
              <span>See Coverage &amp; Freshness</span>
            </Link>
          </div>
        </div>

        <div
          className="animate-zq-fade-up relative -mb-16 mt-12 h-[260px] w-full overflow-hidden rounded-[18px] border border-white/[0.14] bg-white/[0.05] sm:-mb-24 sm:h-[380px] lg:-mb-[142px] lg:mt-[87px] lg:h-[500px]"
          style={{ animationDelay: "340ms" }}
        >
          <Image
            src="/images/compare-countries/hero-specimen.png"
            alt="Illustrative country comparison workspace preview"
            fill
            priority
            sizes="(max-width: 1440px) 100vw, 1240px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
