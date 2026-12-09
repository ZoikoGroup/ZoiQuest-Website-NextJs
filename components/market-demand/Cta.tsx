import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

const IMG = "/images/market-demand/";
const ICONS = "/images/market-demand/icons/";

export default function Cta() {
  return (
    <section className="bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[460px] max-w-[1416px] flex-col items-center justify-center overflow-hidden rounded-[40px] px-6 py-16 text-center text-white lg:min-h-[520.3px] lg:rounded-[80px] lg:px-16"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, #0B4F58 0%, #07323A 55%, #062A2E 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.18]"
        >
          <Image
            src={`${IMG}cta-evaluate-zoiquest.webp`}
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1416px"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-[838px] flex-col items-center">
          <Reveal>
            <div className="text-[13px] font-bold tracking-[0.04em] text-[#8FE0D6]">
              <span className="text-[#00C8B8]">/</span> Evaluate ZoiQuest
            </div>
          </Reveal>

          <SplitText
            as="h2"
            text="Ready to evidence before you read the trend."
            className="mt-4 max-w-[838px] text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
          />

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[650px] text-[16px] leading-[1.6] text-white/85 sm:text-[17px]">
              Review the source and method, then validate a hypothesis before
              committing resources. Coverage depends on approved sources and
              rights.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="#method"
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-[15px] font-bold text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore the Methodology</span>
                <Image
                  src={`${ICONS}arrow-dark.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                />
              </Link>
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center rounded-full border border-white/35 bg-white/7 px-7 text-[15px] font-bold text-white transition-colors hover:bg-white/14"
              >
                Book a Demo
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
