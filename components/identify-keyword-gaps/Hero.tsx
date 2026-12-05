import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const EQUATION_INPUTS = [
  {
    icon: "/images/identify-keyword-gaps/icons/hero-topic.svg",
    label: "Topic",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/hero-intent.svg",
    label: "Intent",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/hero-coverage.svg",
    label: "Coverage",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/hero-evidence.svg",
    label: "Evidence",
  },
];

/** Section 02 — HERO (Identify keyword gaps worth investigating.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] lg:rounded-b-[80px]"
      style={{
        background:
          "radial-gradient(62.5% 73.3% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <Image
        src="/images/identify-keyword-gaps/hero-bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 36% 48% at 82% 30%, rgba(91,227,214,0.16) 0%, rgba(91,227,214,0) 100%)",
        }}
      />

      <div className={`${CONTAINER} relative py-16 sm:py-20 lg:py-[114px]`}>
        <div className="flex flex-col items-center text-center">
          <div className="animate-zq-fade-up flex items-center gap-[14px]">
            <span
              aria-hidden="true"
              className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
            />
            <p className="text-[13px] font-bold uppercase leading-[17.85px] tracking-[0.2em] text-[#5BE3D6] sm:text-[14px]">
              Use case / Discover &amp; Diagnose
            </p>
          </div>

          <h1
            className="animate-zq-fade-up mt-[15px] text-[40px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-[58px] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
            style={{ animationDelay: "90ms" }}
          >
            Identify keyword gaps{" "}
            <span className="text-[#00C8B8]">
              worth
              <br />
              investigating.
            </span>
          </h1>

          <p
            className="animate-zq-fade-up mt-[17px] max-w-[615px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
            style={{ animationDelay: "180ms" }}
          >
            Find opportunities where audience questions, search intent and
            <br className="hidden min-[1400px]:inline" /> your existing content
            may not line up, using comparable research
            <br className="hidden min-[1400px]:inline" /> and transparent
            evidence.
          </p>

          <div
            className="animate-zq-fade-up mt-7 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "270ms" }}
          >
            <Link
              href="/#keyword-research"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
            >
              <span>Explore Keyword Research</span>
              <Image
                src="/images/identify-keyword-gaps/icons/arrow-dark.svg"
                alt=""
                width={18}
                height={18}
                unoptimized
                className="size-[18px] shrink-0"
              />
            </Link>

            <Link
              href="/#data-methodology"
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-semibold leading-none text-white transition-colors hover:bg-white/[0.14]"
            >
              <span>Review Data Methodology</span>
            </Link>
          </div>
        </div>

        <div
          aria-label="Topic plus intent plus coverage plus evidence equals a provisional gap"
          className="animate-zq-fade-up mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          style={{ animationDelay: "340ms" }}
        >
          {EQUATION_INPUTS.map((item) => (
            <div key={item.label} className="contents">
              <div className="flex h-[151px] w-[148px] flex-col items-center justify-start rounded-[20px] border border-white/20 bg-white/[0.07] pt-[21px] sm:w-[171px]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#00C8B8]/[0.16]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px]"
                  />
                </span>
                <span className="mt-2.5 text-[19px] font-bold leading-[24.23px] text-white">
                  {item.label}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="shrink-0 text-[32px] font-light leading-[40.8px] text-[#00C8B8]"
              >
                +
              </span>
            </div>
          ))}

          <span
            aria-hidden="true"
            className="hidden shrink-0 text-[32px] font-light leading-[40.8px] text-[#00C8B8] sm:inline"
          >
            =
          </span>

          <div className="flex h-[151px] w-full max-w-[220px] flex-col items-center justify-start rounded-[20px] border border-[#00C8B8] bg-[#00C8B8] pt-[21px] sm:w-[190px]">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#07282C]/[0.12]">
              <Image
                src="/images/identify-keyword-gaps/icons/hero-gap.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="size-[22px]"
              />
            </span>
            <span className="mt-2.5 text-[19px] font-bold leading-[24.23px] text-[#073D48]">
              Provisional gap
            </span>
            <span className="mt-2.5 text-[13px] leading-[16.57px] text-[#07282C]/80">
              for a human to review
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
