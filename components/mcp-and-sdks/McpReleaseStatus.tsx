import { CONTAINER } from "@/components/rank-tracking/ui";

function NotReleasedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="2.4 2.4"
      />
    </svg>
  );
}

function PreviewFlaskIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M6.25 2.25h3.5M6.75 2.25v4L3.5 12.25a1 1 0 0 0 .88 1.5h7.24a1 1 0 0 0 .88-1.5L9.25 6.25v-4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LimitedUsersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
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

function GenerallyAvailableIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m5.5 8.1 1.65 1.65 3.35-3.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DeprecatedClockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M8 5v3l2 1.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const RELEASE_STATES = [
  {
    title: "Not released",
    description: "Documentation only. Nothing to connect to or install.",
    Icon: NotReleasedIcon,
    current: true,
  },
  {
    title: "Preview",
    description: "Early access for named testers, with limits.",
    Icon: PreviewFlaskIcon,
    current: false,
  },
  {
    title: "Limited",
    description: "Available to eligible tenants under specific terms.",
    Icon: LimitedUsersIcon,
    current: false,
  },
  {
    title: "Generally available",
    description: "Released, with a published compatibility matrix.",
    Icon: GenerallyAvailableIcon,
    current: false,
  },
  {
    title: "Deprecated",
    description: "Being retired, with sunset and migration notes.",
    Icon: DeprecatedClockIcon,
    current: false,
  },
] as const;

/** Section 04 — RELEASE STATUS (Five states, written in words) */
export default function McpReleaseStatus() {
  return (
    <section
      id="release-status"
      className="w-full bg-[#062428] py-16 sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / Release status
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[46px]">
              Five states, written in words
            </h2>
          </div>

          <p className="max-w-[460px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
            Approving this documentation doesn&apos;t release anything. A status
            changes only with signed runtime evidence and an accountable owner.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
          {RELEASE_STATES.map(({ title, description, Icon, current }) => (
            <article
              key={title}
              className={`flex flex-col rounded-[16px] p-5 ${
                current
                  ? "border border-[#00C8B8] bg-[#0B3B3F] shadow-[0_12px_32px_rgba(0,200,184,0.08)]"
                  : "border border-white/10 bg-[#0A2E33]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon />
                {current && (
                  <span className="inline-flex items-center rounded-full bg-[#135A5C] px-2.5 py-0.5 text-[10px] font-bold uppercase leading-[14px] tracking-[0.06em] text-[#4CE5D5]">
                    CURRENT
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-[15px] font-bold leading-[20px] text-white">
                {title}
              </h3>

              <p className="mt-2 text-[12.5px] leading-[19px] text-[#9EB7B9]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
