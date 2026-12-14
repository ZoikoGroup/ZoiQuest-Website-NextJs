import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 16 — CTA (See how quality and limits are disclosed) */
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
          src="/images/quality-limitations/cta-background.png"
          alt=""
          fill
          sizes="(min-width: 1440px) 1416px, 100vw"
          className="pointer-events-none object-cover mix-blend-luminosity"
        />

        <Reveal>
          <div className="relative z-10 mx-auto flex max-w-[665px] flex-col items-center">
            <p className="text-[14px] font-semibold leading-[16.8px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">Evaluate ZoiQuest</span>
            </p>

            <SplitText
              as="h2"
              lines={["See how quality and", "limits are disclosed"]}
              className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[615px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]">
              A demo is an evaluation conversation about how measurement quality
              is assessed and bounded — not a certified quality score or an SLA.
              We’ll walk through the dimensions, the measurement card and the
              correction process.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Book a Demo</span>
                <Image
                  src="/images/quality-limitations/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px]"
                />
              </Link>

              <Link
                href="#how-assessed"
                className="inline-flex h-14 items-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-semibold leading-none text-white transition-colors hover:bg-white/15"
              >
                <span>See the method</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
