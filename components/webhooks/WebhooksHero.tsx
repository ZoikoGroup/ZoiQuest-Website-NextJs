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

function NotConfirmedClockIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#6B8284]"
    >
      <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M7 4.5V7l1.75 1.1"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SERVICE_AVAILABILITY_ROWS = [
  {
    label: "Event registry",
    value: "Not published",
  },
  {
    label: "Signing profile",
    value: "Not published",
  },
  {
    label: "Last reviewed",
    value: "12/12/2026",
  },
] as const;

/** Section 01 — WEBHOOKS HERO (Webhooks. Events and replay controls.) */
export default function WebhooksHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[28px] bg-[#EEF6F5] lg:rounded-b-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 52%, rgba(255, 255, 255, 0.72) 0%, rgba(238, 246, 245, 0) 58%)",
        }}
      />

      <div
        className={`${CONTAINER} relative py-14 sm:py-16 lg:pb-[86px] lg:pt-[86px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,658fr)_minmax(0,518fr)] lg:gap-8 min-[1400px]:gap-[64px]">
          <div className="flex flex-col items-start">
            <p className="animate-zq-fade-up text-[12.5px] font-bold uppercase leading-[18px] tracking-[0.22em] text-[#00C8B8] min-[1400px]:text-[13.5px]">
              Developers
            </p>

            <h1
              className="animate-zq-fade-up mt-3 text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#07282C] sm:text-5xl lg:text-[clamp(48px,4.5vw,66px)] lg:leading-[1.04] min-[1400px]:text-[68px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">Webhooks.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                Events and replay
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                controls.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 text-base leading-7 text-[#51696B] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14.5px,1.26vw,18px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[18.5px] min-[1400px]:leading-[30.4px] min-[1400px]:tracking-[-0.01em]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Learn how ZoiQuest webhook events, deliveries and replay
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                controls could work, and how to verify every delivery your
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                receiver accepts. Only capabilities with signed engineering
              </span>
              <br className="hidden xl:inline" /> evidence will be listed as
              live.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#setup-requirements"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[15px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[16px]"
              >
                <span>View setup requirements</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="#delivery-verification"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-[#C6D8D8] bg-white/75 px-[27px] text-[15px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-white min-[1400px]:text-[16px]"
              >
                <span>How deliveries are verified</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 text-[#07282C] shadow-[0_20px_60px_rgba(7,40,44,0.08)] sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[16px] font-bold leading-[22px] text-[#07282C]">
                  Service availability
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3ECEC] bg-[#F5F9F9] px-3 py-1 text-[11px] font-semibold leading-[15px] text-[#6B8284]">
                  <NotConfirmedClockIcon />
                  <span>Not confirmed</span>
                </span>
              </div>

              <p className="mt-3 text-[12px] leading-[18px] text-[#6B8284]">
                The outbound event service hasn&apos;t been confirmed as
                released. This page is educational until it is.
              </p>

              <dl className="mt-4 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3] text-[12.5px] leading-[18px]">
                {SERVICE_AVAILABILITY_ROWS.map(({ label, value }) => (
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
