import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PILLARS: { key: string; icon: string; text: ReactNode }[] = [
  {
    key: "dimensions",
    icon: "/images/quality-limitations/icons/hero-dimensions.svg",
    text: (
      <>
        Several dimensions, never one composite
        <br className="hidden xl:inline" /> score
      </>
    ),
  },
  {
    key: "accuracy",
    icon: "/images/quality-limitations/icons/hero-accuracy.svg",
    text: (
      <>
        Accuracy means checked against a
        <br className="hidden xl:inline" /> reference set
      </>
    ),
  },
  {
    key: "scope",
    icon: "/images/quality-limitations/icons/hero-scope.svg",
    text: (
      <>
        Compared only when method and scope
        <br className="hidden xl:inline" /> align
      </>
    ),
  },
  {
    key: "limits",
    icon: "/images/quality-limitations/icons/hero-limits.svg",
    text: (
      <>
        Limits disclosed — not-assessed is not
        <br className="hidden xl:inline" /> zero
      </>
    ),
  },
];

/** Section 01 — HERO (Know the limits of every measurement.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#07282C] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "linear-gradient(134deg, rgba(7, 40, 44, 0.94) 0%, rgba(10, 58, 64, 0.82) 45%, rgba(10, 58, 64, 0.42) 100%)",
      }}
    >
      <div
        className={`${CONTAINER} relative pb-16 pt-16 sm:pb-20 sm:pt-20 lg:pb-[70px] lg:pt-[110px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-10 xl:grid-cols-[1fr_551px] xl:gap-[25px]">
          <div className="flex flex-col items-start">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#8FE0D6]">
              Use case · Search intelligence
            </p>

            <h1
              className="animate-zq-fade-up mt-[19px] text-[42px] font-extrabold leading-[1.02] tracking-[-0.025em] text-white sm:text-6xl xl:text-[64px] min-[1400px]:text-[72px] min-[1400px]:leading-[73.44px]"
              style={{ animationDelay: "90ms" }}
            >
              Know the <span className="text-[#00C8B8]">limits</span>
              <br />
              of every
              <br />
              measurement.
            </h1>

            <p
              className="animate-zq-fade-up mt-[19px] max-w-[655px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              Data quality describes whether a specific observation is usable
              for a stated purpose — given its source, method, scope, age and
              limitations. Quality isn’t one score; it’s several dimensions,
              each with its own boundary.
            </p>

            <div
              className="animate-zq-fade-up mt-[19px] flex flex-wrap items-center gap-3.5 pt-2"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-base font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Book a demo</span>
                <Image
                  src="/images/quality-limitations/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#how-assessed"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.12] px-[26px] text-base font-semibold leading-[25.6px] text-white backdrop-blur-[4px] transition-colors hover:bg-white/20"
              >
                <span>See the method</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up rounded-[18px] border border-white/[0.14] bg-white/[0.05] p-4"
            style={{ animationDelay: "160ms" }}
          >
            <div className="relative aspect-[517/438] w-full overflow-hidden rounded-[14px] shadow-[0_24px_70px_0_rgba(7,40,44,0.35)]">
              <Image
                src="/images/quality-limitations/hero-quality-card.png"
                alt="Illustrative measurement quality card specimen with dimensions and limits, no composite score"
                fill
                priority
                sizes="(min-width: 1280px) 517px, (min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
              <span className="absolute right-3 top-3 inline-flex h-[23px] items-center rounded-full bg-[#CFEEE8] px-2.5 text-[10.5px] font-bold tracking-[0.02em] text-[#07403C]">
                SPECIMEN
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/[0.12] pt-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => (
            <div key={item.key} className="flex flex-col gap-3">
              <span className="flex size-10 items-center justify-center rounded-[11px] border border-[#00C8B8]/[0.28] bg-[#00C8B8]/[0.14]">
                <Image
                  src={item.icon}
                  alt=""
                  width={19}
                  height={19}
                  unoptimized
                  className="size-[19px]"
                />
              </span>
              <p className="max-w-[297px] text-[14px] font-semibold leading-[18.2px] tracking-[-0.25px] text-[#EAFFF9]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
