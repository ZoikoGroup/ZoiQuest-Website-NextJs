import Image from "next/image";
import Link from "next/link";
import { ArrowDownIcon } from "./icons";
import TopicMenu from "./TopicMenu";
import { CONTAINER, Lines, TOPICS } from "./ui";

/** Section 00 — HERO (SEO fundamentals. How search really works.) */
export default function Hero() {
  return (
    <section
      className="relative w-full rounded-b-[40px] bg-[#062A2E] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(90% 122% at 78% 38%, #0B4A52 0%, #07363C 45%, #062A2E 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-b-[40px] lg:rounded-b-[80px]"
        style={{
          backgroundImage:
            "radial-gradient(36% 54% at 82% 30%, rgba(91, 227, 214, 0.1) 0%, rgba(91, 227, 214, 0) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[110px] lg:pt-[96px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_460px] xl:gap-12 min-[1400px]:grid-cols-[1fr_518px] min-[1400px]:gap-16">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[17.85px] tracking-[0.2em] text-[#5BE3D6]">
                Learn the fundamentals
              </p>
            </div>

            {/* Always exactly three lines: each line is nowrap, and the size
                is capped so the longest line (~8.75em) fits the column. */}
            <h1
              className="animate-zq-fade-up mt-6 whitespace-nowrap text-[min(10vw,42px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl xl:text-[60px] min-[1400px]:text-[68px] min-[1440px]:text-[72px] min-[1440px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="block">SEO fundamentals.</span>
              <span className="block text-[#00C8B8]">How search really</span>
              <span className="block text-[#00C8B8]">works.</span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[640px] text-base leading-7 text-white/85 sm:text-[17.5px] sm:leading-[29px] min-[1400px]:max-w-none min-[1400px]:text-[19px] min-[1400px]:leading-[31px]"
              style={{ animationDelay: "180ms" }}
            >
              <Lines
                lines={[
                  "SEO is work that helps people and search engines find and understand",
                  "useful pages in unpaid search results. This guide explains how that",
                  "happens, step by step, without shortcuts or promises.",
                ]}
              />
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#what-seo-means"
                className="inline-flex h-14 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Start from the beginning</span>
                <ArrowDownIcon className="size-[18px] shrink-0" />
              </Link>

              <TopicMenu topics={TOPICS} />
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative mx-auto aspect-[518/373] w-full max-w-[518px] overflow-hidden rounded-[30px]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/fundamentals/hero-seo-specialist-at-laptop.webp"
              alt="Smiling SEO specialist at a desk with a laptop showing analytics charts"
              fill
              priority
              sizes="(min-width: 1280px) 518px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
