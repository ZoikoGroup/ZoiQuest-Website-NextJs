import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightSmallIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#07282C]"
    >
      <path
        d="M3.25 8h9.5m0 0L9 4.25M12.75 8 9 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** CTA — STAY CURIOUS (No role for you yet? Get to know us first.) */
export default function CareersStayCuriousCtaSection() {
  return (
    <section
      id="stay-curious"
      className="w-full bg-[#F5F9F9] py-10 sm:py-12 lg:py-16"
    >
      <div className={CONTAINER}>
        <div
          className="relative overflow-hidden rounded-[24px] bg-[#062428] px-6 py-14 text-center text-white shadow-[0_18px_44px_rgba(7,40,44,0.14)] sm:rounded-[28px] sm:px-10 sm:py-16 lg:px-14 lg:py-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 42%, rgba(16, 83, 90, 0.55) 0%, rgba(6, 36, 40, 0.96) 72%)",
          }}
        >
          <div className="relative mx-auto flex max-w-[680px] flex-col items-center">
            <p className="text-[12.5px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8] sm:text-[13px]">
              / Stay curious
            </p>

            <h2 className="mt-2.5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[44px]">
              No role for you yet? Get to know us first.
            </h2>

            <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#9EB7B9] sm:text-[14.5px] sm:leading-[22px]">
              Learn what we&apos;re building, and come back when new roles open.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/about"
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#00C8B8] px-6 text-[13px] font-bold leading-[18px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>About ZoiQuest</span>
                <ArrowRightSmallIcon />
              </Link>

              <Link
                href="/platform"
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-[#0A2E33]/80 px-6 text-[13px] font-bold leading-[18px] text-white transition-colors hover:bg-[#0A2E33]"
              >
                <span>Explore the platform</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
