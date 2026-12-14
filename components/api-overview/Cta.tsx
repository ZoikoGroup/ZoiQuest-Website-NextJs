import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 15 — CTA (Talk to us about approved API access) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[480px] max-w-[1416px] items-center justify-center overflow-hidden rounded-[40px] px-6 py-20 text-center sm:px-12 lg:min-h-[571px] lg:rounded-[80px] lg:py-24"
        style={{
          background:
            "radial-gradient(122% 103% at 50% 0%, #0B4F58 0%, #07323A 55%, #062A2E 100%)",
        }}
      >
        <Image
          src="/images/api-overview/cta-background.png"
          alt=""
          fill
          sizes="(min-width: 1440px) 1416px, 100vw"
          className="pointer-events-none object-cover mix-blend-luminosity"
        />

        <Reveal>
          <div className="relative z-10 mx-auto flex max-w-[677px] flex-col items-center">
            <p className="text-[14px] font-semibold leading-[16.8px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">Developers</span>
            </p>

            <SplitText
              as="h2"
              lines={["Talk to us about", "approved API access"]}
              className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[640px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]">
              There’s no self-serve key here. A conversation establishes whether
              <br className="hidden md:inline" /> an approved API and version fit
              your use case — and points you to
              <br className="hidden md:inline" /> the contract-backed reference
              that is the real source of truth.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Request API access</span>
                <Image
                  src="/images/api-overview/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px]"
                />
              </Link>

              <Link
                href="#"
                className="inline-flex h-14 items-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-semibold leading-[25.6px] text-white transition-colors hover:bg-white/15"
              >
                <span>Back to start</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
