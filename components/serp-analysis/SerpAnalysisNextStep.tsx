import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#07282C]"
    >
      <path
        d="M3.75 9h10.5m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Section — NEXT STEP (See how SERP analysis fits your team) */
export default function SerpAnalysisNextStep() {
  return (
    <section
      id="serp-next-step"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="relative overflow-hidden rounded-[24px] bg-[#062428] px-6 py-14 text-center text-white shadow-[0_16px_42px_rgba(7,40,44,0.14)] sm:rounded-[28px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <Image
            src="/images/serp/17.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1024px) 1280px, 100vw"
            className="object-cover object-top"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#062428]/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 45%, rgba(6, 36, 40, 0.35) 0%, rgba(6, 36, 40, 0.82) 100%)",
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-[680px] flex-col items-center">
            <p className="text-[12px] font-semibold leading-[16px] tracking-[0.01em] text-[#00C8B8]">
              / Next step
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
              See how SERP analysis fits your
              <br />
              team
            </h2>

            <p className="mt-3.5 max-w-[500px] text-[13.5px] leading-[21px] text-[#CBE3E4] sm:text-[14.5px] sm:leading-[22px]">
              Explore the rest of the platform, or talk to us about what&apos;s
              available today.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/platform"
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#00C8B8] px-5 text-[13px] font-bold leading-[18px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore the platform</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="/demo"
                className="inline-flex h-[44px] items-center justify-center rounded-full border border-white/25 bg-[#062428]/60 px-5 text-[13px] font-bold leading-[18px] text-white backdrop-blur-[2px] transition-colors hover:bg-white/15"
              >
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
