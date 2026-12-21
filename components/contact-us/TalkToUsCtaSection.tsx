import Image from "next/image";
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

/** CTA — TALK TO US (Want to see ZoiQuest in action?) */
export default function TalkToUsCtaSection() {
  return (
    <section
      id="talk-to-us"
      className="w-full bg-white py-10 sm:py-12 lg:py-16"
    >
      <div className={CONTAINER}>
        <div className="relative overflow-hidden rounded-[24px] bg-[#062428] px-6 py-14 text-center text-white shadow-[0_18px_44px_rgba(7,40,44,0.14)] sm:rounded-[28px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <Image
            src="/images/contact-us/17.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            aria-hidden="true"
            className="pointer-events-none object-cover object-center opacity-35"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#062428]/70"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 45%, rgba(6, 36, 40, 0.35) 0%, rgba(6, 36, 40, 0.85) 100%)",
            }}
          />

          <div className="relative mx-auto flex max-w-[680px] flex-col items-center">
            <p className="text-[12.5px] font-semibold leading-[18px] tracking-[0.01em] text-[#7BD5CE] sm:text-[13px]">
              / Talk to us
            </p>

            <h2 className="mt-2.5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[44px]">
              Want to see ZoiQuest in action?
            </h2>

            <p className="mt-3 max-w-[520px] text-[13px] leading-[20px] text-[#CBE3E4] sm:text-[14.5px] sm:leading-[22px]">
              Book a live demo with our team, focused on what you need.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/demo"
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#00C8B8] px-6 text-[13px] font-bold leading-[18px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Book a demo</span>
                <ArrowRightSmallIcon />
              </Link>

              <Link
                href="/pricing"
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-white/25 bg-[#0A2E33]/75 px-6 text-[13px] font-bold leading-[18px] text-white transition-colors hover:bg-[#0A2E33]"
              >
                <span>See pricing</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
