import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

/** Section 15 — Next step (Review the evidence. Refine the scope. Decide what deserves attention.) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[480px] max-w-[1416px] items-center overflow-hidden rounded-[36px] p-6 sm:p-10 lg:min-h-[567.8px] lg:rounded-[48px] lg:p-12"
        style={{
          backgroundImage:
            "linear-gradient(171deg, rgba(15, 80, 88, 1) 0%, rgba(7, 40, 44, 1) 100%)",
        }}
      >
        <Image
          src={`${IMG}cta-bg.webp`}
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1416px"
          className="object-cover"
        />

        <Reveal className="relative z-10 w-full max-w-[620px]">
          <div className="flex flex-col gap-4 rounded-[28px] bg-white p-7 sm:rounded-[32px] sm:p-11">
            <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
              / Next step
            </p>
            <SplitText
              as="h2"
              lines={[
                "Review the evidence.",
                "Refine the scope.",
                "Decide what deserves",
                "attention.",
              ]}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-[15px] leading-6 text-[#4A5F62]">
              Coverage and freshness vary by approved sources and markets. This
              is not a promise of measurement across every engine, model or
              market.
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Link
                href="#method"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#10535A] px-7 text-base font-semibold leading-none text-white transition-colors hover:bg-[#0C4046]"
              >
                <span>Explore the Methodology</span>
                <Image
                  src={`${ICON}cta-arrow-white.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center rounded-full border border-[#DCE8E8] bg-white px-7 text-base font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#F4F8F8]"
              >
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
