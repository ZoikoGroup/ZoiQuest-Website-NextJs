import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function InsufficientScopeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="5.5"
        cy="10.5"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="m7.35 8.65 5.4-5.4m0 0 1.5 1.5m-1.5-1.5-1.25-1.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IncompatibleVersionIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 13.75V7.5m0 0L4.75 4.25M8 7.5l3.25-3.25M4.75 6.75v-2.5h2.5M11.25 6.75v-2.5h-2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RateLimitedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 11.5a6.25 6.25 0 1 1 11 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="m8 8.25 2.5-2.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8.25" r="1" fill="currentColor" />
    </svg>
  );
}

function TimeoutIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 5.25V8l1.75 1.15M2.75 2.75l10.5 10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NotAuthorizedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="3.25"
        y="7.25"
        width="9.5"
        height="6.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5.25 7.25V5a2.75 2.75 0 0 1 5.5 0v2.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ToolNotReleasedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m3.6 3.6 8.8 8.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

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

function ChangelogHistoryIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.75 8a5.25 5.25 0 1 0 1.4-3.55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M2.75 2.5v2.25H5M8 5.25V8l2 1.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SupportUsersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <circle
        cx="6.25"
        cy="5.5"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M2.25 13c0-2.1 1.8-3.5 4-3.5s4 1.4 4 3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10.75 5.75a2 2 0 0 1 0 3.5M11.75 13c0-1.6-1.15-2.75-2.5-3.15"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ERROR_CARDS = [
  {
    title: "Insufficient scope",
    description:
      "The token lacks a required scope. Ask an admin to review the grant.",
    Icon: InsufficientScopeIcon,
  },
  {
    title: "Incompatible version",
    description:
      "Client and server disagree on the protocol version. Check the compatibility table.",
    Icon: IncompatibleVersionIcon,
  },
  {
    title: "Rate limited (429)",
    description:
      "Too many requests. Wait as long as the retry header says before trying again.",
    Icon: RateLimitedIcon,
  },
  {
    title: "Timeout",
    description:
      "The result is uncertain. Check the outcome before you retry a write.",
    Icon: TimeoutIcon,
  },
  {
    title: "Not authorized",
    description:
      "Access is denied without revealing whether the object exists.",
    Icon: NotAuthorizedIcon,
  },
  {
    title: "Tool not released",
    description:
      "The tool isn't available for your tenant, and there's no way to request it from here.",
    Icon: ToolNotReleasedIcon,
  },
] as const;

const SUPPORT_CARDS = [
  {
    title: "Changelog: not published",
    description: "There's no signed history yet, so no dates are shown.",
    Icon: ChangelogHistoryIcon,
  },
  {
    title: "Developer support",
    description: "[VERIFIED SUPPORT CHANNEL]. No response time is promised.",
    Icon: SupportUsersIcon,
  },
] as const;

/** Section 11 & 12 — TROUBLESHOOTING & VERSIONS, UPDATES AND SUPPORT */
export default function McpTroubleshootingAndSupport() {
  return (
    <>
      <section
        id="troubleshooting"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-[540px]">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Troubleshooting
              </p>
              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Errors that explain how to
                <br />
                recover
              </h2>
            </div>

            <p className="max-w-[440px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Stable error categories with safe next steps and a reference ID.
              Errors never include stack traces, tokens or request bodies.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
            {ERROR_CARDS.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 rounded-[14px] border border-[#E3ECEC] bg-white p-5 shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EAF5F4]">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[12px] leading-[18px] text-[#51696B]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="versions-updates-support"
        className="w-full bg-white pb-14 sm:pb-16 lg:pb-20"
      >
        <div className={CONTAINER}>
          <div className="rounded-[24px] bg-[#062428] p-6 text-white shadow-[0_16px_44px_rgba(6,36,40,0.14)] sm:p-10 lg:rounded-[32px] lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,550fr)_minmax(0,480fr)] lg:gap-12">
              <div className="flex flex-col items-start">
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                  / Versions, updates &amp; support
                </p>

                <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                  Changes will be versioned
                  <br />
                  and announced
                </h2>

                <p className="mt-4 max-w-[500px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
                  Protocol, SDK and schema changes will carry upgrade notes and
                  sunset dates once there&apos;s a release to track. Until then,
                  nothing is listed, so there&apos;s nothing out of date to
                  follow.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    href="/api-overview"
                    className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#00C8B8] px-6 text-[14px] font-bold leading-[20px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                  >
                    <span>Read the API overview</span>
                    <ArrowRightIcon />
                  </Link>

                  <Link
                    href="/agent-safety"
                    className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/25 bg-white/[0.04] px-6 text-[14px] font-bold leading-[20px] text-white transition-colors hover:bg-white/10"
                  >
                    <span>Read Agent Safety</span>
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {SUPPORT_CARDS.map(({ title, description, Icon }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3.5 rounded-[16px] border border-white/15 bg-[#0B3237] px-6 py-5"
                  >
                    <Icon />
                    <div className="min-w-0">
                      <h3 className="text-[14.5px] font-bold leading-[20px] text-white">
                        {title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-[18px] text-[#9EB7B9]">
                        {description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
