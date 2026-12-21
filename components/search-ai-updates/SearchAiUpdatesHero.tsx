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

/** Hero — SEARCH & AI UPDATES (Search & AI updates. Verified, dated, sourced.) */
export default function SearchAiUpdatesHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#062428] text-white lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[72%]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 24%, rgba(0, 200, 184, 0.12) 0%, rgba(6, 36, 40, 0) 62%)",
        }}
      />

      <div className={`${CONTAINER} relative pt-14 sm:pt-16 lg:pt-[76px]`}>
        <div className="mx-auto flex max-w-[780px] flex-col items-center text-center">
          <p className="animate-zq-fade-up text-[11px] font-bold uppercase leading-[16px] tracking-[0.22em] text-[#7BD5CE] min-[1400px]:text-[12px]">
            Research &amp; insights
          </p>

          <h1
            className="animate-zq-fade-up mt-3.5 text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[54px]"
            style={{ animationDelay: "90ms" }}
          >
            Search &amp; AI updates.
            <br />
            <span className="text-[#00C8B8]">Verified, dated, sourced.</span>
          </h1>

          <p
            className="animate-zq-fade-up mt-4 max-w-[600px] text-[13.5px] leading-[21px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]"
            style={{ animationDelay: "180ms" }}
          >
            Changes from search engines and AI providers, each linked to the
            provider&apos;s own announcement. We separate what was announced,
            what&apos;s live and what&apos;s still rolling out, and correct
            mistakes in the open.
          </p>

          <div
            className="animate-zq-fade-up mt-6 flex flex-wrap items-center justify-center gap-3.5"
            style={{ animationDelay: "270ms" }}
          >
            <Link
              href="#update-types"
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#00C8B8] px-5 text-[13px] font-bold leading-[18px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
            >
              <span>See update types</span>
              <ArrowRightIcon />
            </Link>

            <Link
              href="#how-we-verify"
              className="inline-flex h-[42px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-5 text-[13px] font-bold leading-[18px] text-white transition-colors hover:bg-white/10"
            >
              <span>How we verify</span>
            </Link>
          </div>
        </div>

        <div
          className="animate-zq-fade-up mt-10 sm:mt-12"
          style={{ animationDelay: "160ms" }}
        >
          <div className="relative aspect-[25/6.6] w-full overflow-hidden rounded-t-[20px] bg-[#0A2E33] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/search/1.png"
              alt="Researchers reviewing an AI capabilities presentation screen in a dark studio"
              fill
              priority
              sizes="(min-width: 1024px) 1280px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
