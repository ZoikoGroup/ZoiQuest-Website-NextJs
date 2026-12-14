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

function NotReleasedIcon() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 text-[#6B8284]"
    >
      <circle
        cx="7"
        cy="7"
        r="5.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeDasharray="2.2 2.2"
      />
    </svg>
  );
}

const STATUS_META_ROWS = [
  {
    label: "Last verified",
    value: "12 Dec 2026, 14:30 IST",
  },
  {
    label: "Release owner",
    value: "Developer Platform Release Manager",
  },
  {
    label: "Evidence reference",
    value: "ZQ-DT-DEV-02-MCP · EV-0007",
  },
] as const;

/** Section 01 — HERO (MCP & SDKs. Connect AI tools, safely.) */
export default function McpSdksHero() {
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
                Developers
              </p>
            </div>

            <h1
              className="animate-zq-fade-up mt-[16px] text-[38px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(48px,4.5vw,66px)] lg:leading-[1.04] min-[1400px]:text-[68px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="xl:whitespace-nowrap">MCP &amp; SDKs.</span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                Connect AI tools,
              </span>
              <br />
              <span className="text-[#00C8B8] xl:whitespace-nowrap">
                safely.
              </span>
            </h1>

            <p
              className="animate-zq-fade-up mt-4 text-base leading-7 text-[#C9DADB] sm:text-[17px] sm:leading-[28px] lg:text-[clamp(14.5px,1.26vw,18px)] lg:leading-[1.6] lg:tracking-[-0.01em] min-[1400px]:text-[18.5px] min-[1400px]:leading-[30.4px] min-[1400px]:tracking-[-0.01em]"
              style={{ animationDelay: "180ms" }}
            >
              <span className="xl:whitespace-nowrap">
                Understand ZoiQuest&apos;s options for connecting AI
                applications through
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                the Model Context Protocol (MCP) and SDKs. Availability depends
                on a
              </span>
              <br className="hidden xl:inline" />{" "}
              <span className="xl:whitespace-nowrap">
                verified release, so this page says plainly what exists today
                and what
              </span>
              <br className="hidden xl:inline" /> doesn&apos;t yet.
            </p>

            <div
              className="animate-zq-fade-up mt-6 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#how-mcp-works"
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-[26px] text-[15px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9] min-[1400px]:text-[16px]"
              >
                <span>Learn how MCP works</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="#release-status"
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-white/35 bg-white/[0.06] px-[27px] text-[15px] font-bold leading-[21.86px] text-white transition-colors hover:bg-white/15 min-[1400px]:text-[16px]"
              >
                <span>Check release status</span>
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
                  Current status
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F7F7] px-3 py-1 text-[11.5px] font-semibold leading-[16px] text-[#6B8284]">
                  <NotReleasedIcon />
                  <span>Not released</span>
                </span>
              </div>

              <p className="mt-3 text-[13px] leading-[19px] text-[#6B8284]">
                MCP access hasn&apos;t been verified for public release. No
                ZoiQuest server address or SDK package is published.
              </p>

              <dl className="mt-5 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3] text-[12.5px] leading-[18px]">
                {STATUS_META_ROWS.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 py-3"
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
