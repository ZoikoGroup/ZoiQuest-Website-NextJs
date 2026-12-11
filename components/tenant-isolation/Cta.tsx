import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 13 — CTA (Review the evidence and its limits first) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[460px] max-w-[1416px] items-center justify-center overflow-hidden rounded-[40px] px-6 py-20 text-center sm:px-12 lg:min-h-[493px] lg:rounded-[80px] lg:py-24"
        style={{
          background:
            "radial-gradient(122% 103% at 50% 0%, #0B4F58 0%, #07323A 55%, #062A2E 100%)",
        }}
      >
        <Image
          src="/images/tenant-isolation/cta-background.png"
          alt=""
          fill
          sizes="(min-width: 1440px) 1416px, 100vw"
          className="pointer-events-none object-cover mix-blend-luminosity"
        />

        <Reveal>
          <div className="relative z-10 mx-auto flex max-w-[850px] flex-col items-center">
            <p className="text-[14px] font-semibold leading-[22.4px] text-[#00C8B8]">
              / Before you rely on it
            </p>

            <SplitText
              as="h2"
              lines={["Review the evidence and its limits", "first"]}
              className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 text-base leading-7 text-white/85 sm:text-[18px] sm:leading-[29px] min-[1400px]:text-[19px] min-[1400px]:leading-[32px]">
              <span className="lg:whitespace-nowrap">
                An isolation statement is only as good as its scope, test date
                and exclusions. A request
              </span>
              <br className="hidden lg:inline" /> route for isolation evidence
              will appear here once an approved channel exists.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/security-overview"
                className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Read the Security overview</span>
                <Image
                  src="/images/tenant-isolation/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px]"
                />
              </Link>

              <span className="inline-flex h-[54px] items-center gap-2.5 rounded-full border border-dashed border-white/35 px-[23px] text-[15px] font-semibold leading-[20.49px] text-[#C9DADB]">
                <Image
                  src="/images/tenant-isolation/icons/cta-status.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <span>Evidence requests: not yet available</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
