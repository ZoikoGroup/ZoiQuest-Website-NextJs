import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";

/** Section 16 — CTA (Look at commerce demand with evidence you can defend.) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div
        className="relative mx-auto flex min-h-[460px] max-w-[1416px] flex-col items-center justify-center overflow-hidden rounded-[40px] px-6 py-20 text-center lg:min-h-[520px] lg:rounded-[80px] lg:py-[114px]"
        style={{
          background:
            "radial-gradient(ellipse 62.5% 96.1% at 50% 0%, #0B4F58 0%, #07323A 55%, #062A2E 100%)",
        }}
      >
        <Image
          src="/images/explore-commerce-demand/cta-background.png"
          alt=""
          fill
          sizes="(min-width: 1440px) 1416px, 100vw"
          className="pointer-events-none object-cover"
        />

        <Reveal>
          <div className="relative z-10 flex flex-col items-center">
            <p className="text-[14px] font-semibold leading-[16.8px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">Next Step</span>
            </p>

            <SplitText
              as="h2"
              lines={[
                "Look at commerce demand with",
                "evidence you can defend.",
              ]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[746px] text-lg leading-[32px] text-white/85 sm:text-[20px]">
              Start with the approved methodology, or request a review with the
              team.
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="#methodology"
                className="inline-flex h-[56px] items-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-[16px] font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#00DFCD]"
              >
                <span>Explore methodology</span>
                <Image
                  src="/images/explore-commerce-demand/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex h-[56px] items-center rounded-full border border-white/35 bg-white/[0.07] px-7 text-[16px] font-semibold leading-[25.6px] text-white transition-colors hover:bg-white/[0.14]"
              >
                Book a demo
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
