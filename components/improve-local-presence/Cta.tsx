import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 16 — CTA (Review your local data with the owner in the room.) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[460px] max-w-[1416px] items-center justify-center overflow-hidden rounded-[40px] lg:min-h-[520px] lg:rounded-[80px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 62.5% 96.1% at 50% 0%, #0B4F58 0%, #07323A 55%, #062A2E 100%)",
        }}
      >
        <Image
          src="/images/improve-local-presence/cta-background.png"
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1416px"
          className="object-cover"
        />

        <Reveal className="relative z-10 w-full">
          <div className="mx-auto flex max-w-[900px] flex-col items-center gap-4 px-6 py-16 text-center sm:px-12 lg:py-[114px]">
            <p className="text-sm font-semibold leading-[16.8px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">Next Step</span>
            </p>
            <SplitText
              as="h2"
              lines={[
                "Review your local data with the",
                "owner in the room.",
              ]}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[758px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]">
              Start with the methodology, or talk to the team. No automated
              connection to
              <br className="hidden md:inline" /> your profiles is implied.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#data-methodology"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-base font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore methodology</span>
                <Image
                  src="/images/improve-local-presence/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-7 text-base font-semibold leading-[25.6px] text-white transition-colors hover:bg-white/15"
              >
                <span>Book a demo</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
