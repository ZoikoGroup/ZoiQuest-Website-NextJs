import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 14 — CTA (Talk through governed actions with the team.) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[460px] max-w-[1416px] flex-col items-center justify-center overflow-hidden rounded-[40px] px-6 py-20 text-center lg:min-h-[484px] lg:rounded-[80px] lg:py-24"
        style={{
          background:
            "radial-gradient(61.3% 103.2% at 50% 0%, #0B4F58 0%, #07323A 55%, #062A2E 100%)",
        }}
      >
        <Image
          src="/images/approve-governed-actions/cta-background.png"
          alt=""
          fill
          sizes="(min-width: 1440px) 1416px, 100vw"
          className="pointer-events-none object-cover"
        />

        <Reveal>
          <div className="relative z-10 flex flex-col items-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#5BE3D6]">
              / Next step
            </p>

            <SplitText
              as="h2"
              lines={["Talk through governed", "actions with the team."]}
              className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[617px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]">
              There is no “Approve now” on this page. Book a demo to see
              <br className="hidden sm:inline" /> what is verified and what is
              still proposed.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Book a Demo</span>
                <Image
                  src="/images/approve-governed-actions/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px]"
                />
              </Link>

              <Link
                href="/#connect-api"
                className="inline-flex h-14 items-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-semibold leading-none text-white transition-colors hover:bg-white/[0.14]"
              >
                <span>View Connect via API</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
