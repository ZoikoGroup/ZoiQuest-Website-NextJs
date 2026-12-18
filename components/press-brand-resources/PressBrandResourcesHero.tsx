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

const BRAND_KIT_STATUS_ROWS = [
  { label: "Brand kit", value: "Being prepared" },
  { label: "File downloads", value: "Not yet available" },
  { label: "Usage terms", value: "Being finalized" },
  { label: "Brand contact", value: "contact.zoiqiest.com" },
] as const;

/** Hero — PRESS & BRAND RESOURCES (Press & brand resources. Official assets, used correctly.) */
export default function PressBrandResourcesHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#062428] text-white lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 74% 50%, rgba(0, 200, 184, 0.11) 0%, rgba(6, 36, 40, 0) 58%)",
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
                Company
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-3.5 text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(46px,4.2vw,62px)] lg:leading-[1.06] min-[1400px]:text-[64px] min-[1400px]:leading-[68px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">Press &amp; brand</span>
              <br />
              <span className="xl:whitespace-nowrap">resources.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                Official assets,
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                used correctly.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 max-w-[545px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15.5px] sm:leading-[25px]"
              style={{ animationDelay: "180ms" }}
            >
              Logos, colours, approved descriptions and photography for
              journalists, partners and anyone writing about ZoiQuest. Each
              asset comes with clear usage terms, and downloads appear only once
              they&apos;re approved and checked.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#resources"
                className="inline-flex h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[22px] text-[13.5px] font-bold leading-[18px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Browse resources</span>
                <ArrowDownIcon />
              </Link>

              <Link
                href="#usage-rules"
                className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-[22px] text-[13.5px] font-bold leading-[18px] text-white transition-colors hover:bg-white/10"
              >
                <span>Usage rules</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 text-[#07282C] shadow-[0_20px_50px_rgba(0,0,0,0.28)] sm:p-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#EDF3F3] pb-4">
                <h2 className="text-[14px] font-bold leading-[20px] text-[#07282C]">
                  Brand kit status
                </h2>

                <span className="inline-flex items-center rounded-full border border-[#EFE0B5] bg-[#FDF6E2] px-2.5 py-0.5 text-[9.5px] font-semibold leading-[14px] text-[#9B6B14]">
                  Being prepared
                </span>
              </div>

              <dl className="divide-y divide-[#EDF3F3]">
                {BRAND_KIT_STATUS_ROWS.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <dt className="text-[12px] font-medium leading-[17px] text-[#7A9193]">
                      {label}
                    </dt>
                    <dd className="text-[12px] font-bold leading-[17px] text-[#07282C] sm:text-right">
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
