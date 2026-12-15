import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 01 — HERO (Learning library. Tutorials and examples.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#062A2E] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(90% 95% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(36% 46% at 82% 30%, rgba(91, 227, 214, 0.16) 0%, rgba(91, 227, 214, 0) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[106px] lg:pt-[114px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,660fr)_minmax(0,540fr)] lg:gap-8 min-[1400px]:gap-[40px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[20.49px] tracking-[0.22em] text-[#00C8B8] min-[1400px]:text-[15px]">
                Guides &amp; practical tools
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-6 [font-family:var(--font-onest-hero),Onest,sans-serif] text-[40px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[clamp(52px,4.8vw,68px)] lg:leading-[1.04] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span>Learning library.</span>
              <br />
              <span className="text-[#00C8B8]">
                Tutorials and
                <br />
                examples.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 [font-family:var(--font-onest-hero),Onest,sans-serif] text-base leading-7 text-white/85 sm:text-[17.5px] sm:leading-[29px] lg:text-[clamp(15.5px,1.35vw,19px)] lg:leading-[1.6] min-[1400px]:text-[20px] min-[1400px]:leading-[32px] min-[1400px]:tracking-normal"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Learn SEO, answer engines and AI search step by step. Each
                lesson
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                says what it teaches, what you need first and what it
                can&apos;t promise.
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                Examples use clearly labelled sample data, never real customer
                results.
              </span>
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#start-here"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] [font-family:var(--font-onest-hero),Onest,sans-serif] text-[16px] font-semibold leading-[25.6px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Start learning</span>
                <Image
                  src="/images/learning-library/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#topics"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] [font-family:var(--font-onest-hero),Onest,sans-serif] text-[16px] font-semibold leading-[25.6px] text-white transition-colors hover:bg-white/15"
              >
                <span>Browse by topic</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[540/469] w-full overflow-hidden rounded-[28px] border border-white/[0.18] shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/learning-library/hero-specimen.webp"
              alt="ZoiQuest learning library tutorials and worked examples"
              fill
              priority
              sizes="(min-width: 1400px) 540px, (min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
