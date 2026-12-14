import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-[18px] shrink-0 text-[#07282C]"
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

function PendingSunburstIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#9A6700]"
    >
      <path
        d="M7 1.75v1.5m0 7.5v1.5M1.75 7h1.5m7.5 0h1.5M3.3 3.3l1.05 1.05m5.3 5.3 1.05 1.05m0-7.4-1.05 1.05m-5.3 5.3L3.3 10.7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="7" cy="7" r="1.75" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

const OFFER_STATUS_ROWS = [
  {
    label: "Price book",
    value: "Not yet signed",
  },
  {
    label: "Markets",
    value: "To be confirmed",
  },
  {
    label: "Online checkout",
    value: "Not available",
  },
  {
    label: "Last checked",
    value: "25/08/2026",
  },
] as const;

/** Section 01 — PRICING HERO (Plans that fit how your team researches.) */
export default function PricingHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#07353C] lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0A3D44]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.97) 0%, rgba(7, 40, 44, 0.88) 50%, rgba(7, 40, 44, 0.55) 100%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[86px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,658fr)_minmax(0,518fr)] lg:gap-8 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[12px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[4px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[20.49px] tracking-[0.22em] text-[#00C8B8] min-[1400px]:text-[15px]">
                Pricing
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-[16px] text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(48px,4.5vw,66px)] lg:leading-[1.04] min-[1400px]:text-[68px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">Plans that fit</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                how your team
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                researches.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 text-base leading-7 text-[#C9DADB] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14.5px,1.26vw,18px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[18.5px] min-[1400px]:leading-[30.4px] min-[1400px]:tracking-[-0.01em]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Compare how ZoiQuest&apos;s capabilities may be packaged, from
                individual
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                research to governed enterprise use. Prices, markets and terms
                are
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                confirmed through an approved inquiry, and they appear here only
              </span>
              <br className="hidden xl:inline" /> once they&apos;re signed.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#compare-plans"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[15px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[16px]"
              >
                <span>Compare plans</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="#ask-about-pricing"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[15px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15 min-[1400px]:text-[16px]"
              >
                <span>Ask about pricing</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="rounded-[20px] bg-white p-6 text-[#07282C] shadow-[0_20px_60px_rgba(0,0,0,0.22)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[16px] font-bold leading-[22px] text-[#07282C]">
                  Offer status
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF3D7] px-3 py-1 text-[11.5px] font-semibold leading-[16px] text-[#8F6500]">
                  <PendingSunburstIcon />
                  <span>Pending</span>
                </span>
              </div>

              <dl className="mt-5 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3] text-[12.5px] leading-[18px]">
                {OFFER_STATUS_ROWS.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="text-[#7D9294]">{label}</dt>
                    <dd className="text-right font-bold text-[#07282C]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
