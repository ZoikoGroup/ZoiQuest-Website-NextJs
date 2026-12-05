import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 02 — HERO (Approve governed actions.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] lg:rounded-b-[80px]"
      style={{
        background:
          "radial-gradient(62.5% 70.7% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 36% 46% at 82% 30%, rgba(91,227,214,0.16) 0%, rgba(91,227,214,0) 100%)",
        }}
      />

      <div className={`${CONTAINER} relative py-16 sm:py-20 lg:py-[114px]`}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-8 xl:grid-cols-[1fr_540px] xl:gap-10 min-[1400px]:grid-cols-[660px_540px] min-[1400px]:gap-[40px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[12px] font-bold uppercase leading-[17.85px] tracking-[0.18em] text-[#5BE3D6] min-[1400px]:text-[14px] min-[1400px]:tracking-[0.2em]">
                Proposed capability / human-reviewed actions
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-6 text-[44px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-[54px] xl:text-[58px] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              Approve{" "}
              <span className="text-[#00C8B8]">
                governed
                <br />
                actions.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[590px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              See how an AI-assisted recommendation could become a
              <br className="hidden min-[1400px]:inline" /> reviewed,
              attributable and explicitly authorized action, without
              <br className="hidden min-[1400px]:inline" /> mixing up discovery,
              decision, approval and execution.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Book a Demo</span>
                <Image
                  src="/images/approve-governed-actions/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/#connect-api"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-[16px] font-semibold leading-none text-white transition-colors hover:bg-white/[0.14]"
              >
                <span>View Connect via API</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative aspect-[540/469] w-full overflow-hidden rounded-[28px] border border-white/[0.18] shadow-[0_24px_70px_0_rgba(0,0,0,0.35)] xl:h-[469px] xl:w-[540px]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/approve-governed-actions/hero-specimen.png"
              alt="Illustrative local search specimen with map pins and a result list"
              fill
              priority
              sizes="(min-width: 1280px) 540px, (min-width: 1024px) 460px, 100vw"
              className="scale-[1.01] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
