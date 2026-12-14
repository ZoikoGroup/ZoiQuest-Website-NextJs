import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 19 — CTA (See how evidence could work for your team.) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[460px] max-w-[1416px] items-center overflow-hidden rounded-[32px] p-6 sm:p-12 lg:min-h-[514px] lg:rounded-[48px]"
        style={{
          background: "linear-gradient(155deg, #0F5058 0%, #07282C 100%)",
        }}
      >
        <Image
          src="/images/data-methodology/cta-background.png"
          alt=""
          fill
          sizes="(min-width: 1440px) 1416px, 100vw"
          className="pointer-events-none object-cover"
        />

        <Reveal>
          <div className="relative z-10 w-full max-w-[620px] rounded-[32px] bg-white p-8 sm:p-[44px]">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Questions about our method
            </p>

            <SplitText
              as="h2"
              lines={["See how evidence", "could work for your", "team."]}
              className="mt-4 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 text-[15px] leading-6 text-[#4A5F62]">
              Book a demo to talk through the method and its limits. Coverage
              depends on approved sources and rights.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#10535A] px-[29px] text-[16px] font-semibold leading-none text-white transition-colors hover:bg-[#0D464C]"
              >
                <span>Book a Demo</span>
                <Image
                  src="/images/data-methodology/icons/arrow-white.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px]"
                />
              </Link>

              <Link
                href="#method"
                className="inline-flex h-14 items-center rounded-full border border-[#DCE8E8] bg-white px-[29px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors hover:border-[#0A766F]/40"
              >
                <span>Read the method</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
