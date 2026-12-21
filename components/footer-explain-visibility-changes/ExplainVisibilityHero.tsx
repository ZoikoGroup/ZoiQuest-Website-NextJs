import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowDownIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#07282C]"
    >
      <path
        d="M9 3.75v10.5m0 0-4-4m4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hero — CONTENT & REPORTING (Explain visibility changes. Evidence before explanation.) */
export default function ExplainVisibilityHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#062428] text-white lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 74% 50%, rgba(0, 200, 184, 0.12) 0%, rgba(6, 36, 40, 0) 60%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[86px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,620fr)_minmax(0,480fr)] lg:gap-10 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-3.5 w-[2.5px] rounded-full bg-[#00C8B8]"
              />
              <p className="text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.2em] text-[#00C8B8] min-[1400px]:text-[12.5px]">
                Content &amp; reporting
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-3.5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(46px,4.2vw,62px)] lg:leading-[1.06] min-[1400px]:text-[64px] min-[1400px]:leading-[68px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">Explain visibility</span>
              <br />
              <span className="xl:whitespace-nowrap">changes.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                Evidence before
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                explanation.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 max-w-[545px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15.5px] sm:leading-[25px]"
              style={{ animationDelay: "180ms" }}
            >
              When clicks or impressions move, the first question isn&apos;t
              &ldquo;why?&rdquo; but &ldquo;what exactly changed, where and
              when?&rdquo; This guide shows how to separate an observed movement
              from its possible causes, without guessing or blaming.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#basics"
                className="inline-flex h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[22px] text-[13.5px] font-bold leading-[18px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Start with the basics</span>
                <ArrowDownIcon />
              </Link>

              <Link
                href="#example-cases"
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-[22px] text-[13.5px] font-bold leading-[18px] text-white transition-colors hover:bg-white/10"
              >
                <span>See example cases</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[22px] bg-[#0A2E33] shadow-[0_20px_50px_rgba(0,0,0,0.32)]">
              <Image
                src="/images/explain/1.png"
                alt="Analyst reviewing printed performance charts and metrics with a pen and calculator"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
