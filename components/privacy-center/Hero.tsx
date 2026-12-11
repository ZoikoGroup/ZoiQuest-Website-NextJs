import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 01 — HERO (Privacy center. Policies and requests.) */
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
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[128px] lg:pt-[114px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,660fr)_minmax(0,540fr)] lg:gap-8 min-[1400px]:gap-[40px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[20.49px] tracking-[0.22em] text-[#00C8B8] min-[1400px]:text-[15px]">
                Security &amp; privacy
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-6 text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[clamp(56px,5vw,72px)] lg:leading-[1.04] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              Privacy center.
              <br />
              <span className="text-[#00C8B8]">
                Policies and
                <br />
                requests.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 text-base leading-7 text-white/85 sm:text-[17.5px] sm:leading-[29px] lg:text-[clamp(15px,1.33vw,19px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[20px] min-[1400px]:leading-[32px] min-[1400px]:tracking-[-0.005em]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Find our privacy notices, understand your options and contact us
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                about your personal data. The rights available to you depend on
                where
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                you are and which service you use. We&apos;ll always say when
                something
              </span>
              <br className="hidden xl:inline" /> isn&apos;t available yet.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#request-form"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-[25.6px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Make a privacy request</span>
                <Image
                  src="/images/privacy-center/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#notice-directory"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-semibold leading-[25.6px] text-white transition-colors hover:bg-white/15"
              >
                <span>Read privacy notices</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[540/469] w-full overflow-hidden rounded-[28px] border border-white/[0.18] shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/privacy-center/hero-specimen.png"
              alt="Illustrative privacy portal specimen"
              fill
              priority
              sizes="(min-width: 1400px) 540px, (min-width: 1024px) 440px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
