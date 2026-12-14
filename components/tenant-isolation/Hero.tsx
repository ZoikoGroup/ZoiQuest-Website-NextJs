import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 01 — HERO (Tenant isolation. Logical and rights boundaries.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] bg-[#062A2E] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(90% 122% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <Image
        src="/images/tenant-isolation/hero-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(36% 54% at 82% 30%, rgba(91, 227, 214, 0.16) 0%, rgba(91, 227, 214, 0) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[138px] lg:pt-[114px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_420px] lg:gap-8 xl:grid-cols-[1fr_440px] xl:gap-[36px] min-[1400px]:grid-cols-[1fr_560px] min-[1400px]:gap-[40px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[17.85px] tracking-[0.2em] text-[#5BE3D6]">
                Security &amp; privacy
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-6 text-[42px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl xl:text-[64px] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              Tenant isolation.
              <br />
              <span className="text-[#00C8B8]">
                Logical and rights
                <br />
                boundaries.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[676px] text-base leading-7 text-white/85 sm:text-[17.5px] sm:leading-[29px] min-[1400px]:text-[19.5px] min-[1400px]:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              An isolation design keeps each tenant&apos;s private resources
              separate
              <br className="hidden lg:inline" /> through authenticated identity
              and context-specific authorization.
              <br className="hidden lg:inline" /> Here we explain that model and
              why it differs from where servers sit. It&apos;s
              <br className="hidden lg:inline" /> the intended design, not a
              measured result.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#enforcement-sequence"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>See how access is decided</span>
                <Image
                  src="/images/tenant-isolation/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="#evidence-methodology"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15"
              >
                <span>What proof to expect</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[560/447] w-full overflow-hidden rounded-[20px] border border-white/[0.16] shadow-[0_24px_70px_rgba(0,0,0,0.28)]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/tenant-isolation/hero-specimen.png"
              alt="Synthetic request log specimen"
              fill
              priority
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
