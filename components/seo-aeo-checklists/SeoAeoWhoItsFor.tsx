import { CONTAINER } from "@/components/rank-tracking/ui";

function SiteOwnersStoreIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 6.25 3.5 3h9l1 3.25M3.25 6.25v7h9.5v-7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 6.25a1.875 1.875 0 0 0 3.75 0 1.875 1.875 0 0 0 3.5 0 1.875 1.875 0 0 0 3.75 0"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 13.25V9.75h3v3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ContentTeamsPenIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m10.75 2.75 2.5 2.5-7.75 7.75-3.25.75.75-3.25 7.75-7.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 4 12 6.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DevelopersCodeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m5.5 5-3 3 3 3m5-6 3 3-3 3M9.25 3.25l-2.5 9.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SeoAnalystsChartIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.75 2.75v10.5h10.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m5.25 10.25 2.5-2.75 2 1.75 3.25-3.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccessibilityReviewerIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="8"
        cy="3.25"
        r="1.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M4.25 5.75h7.5M8 5.75v3.5m0 0-2 4m2-4 2 4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const AUDIENCE_ROLES = [
  {
    title: "Site owners",
    description: "Know what to ask your team or agency for.",
    Icon: SiteOwnersStoreIcon,
  },
  {
    title: "Content teams",
    description: "Clear answers, sources and honest dates.",
    Icon: ContentTeamsPenIcon,
  },
  {
    title: "Developers",
    description: "Status codes, directives and structured data.",
    Icon: DevelopersCodeIcon,
  },
  {
    title: "SEO analysts",
    description: "Definitions that keep metrics honest.",
    Icon: SeoAnalystsChartIcon,
  },
  {
    title: "Accessibility reviewers",
    description: "Headings, tables and text alternatives.",
    Icon: AccessibilityReviewerIcon,
  },
] as const;

/** Section 03 — WHO IT'S FOR (Written for everyone who touches a page) */
export default function SeoAeoWhoItsFor() {
  return (
    <section
      id="who-its-for"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="max-w-[540px]">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Who it&apos;s for
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Written for everyone who
            <br />
            touches a page
          </h2>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-5">
          {AUDIENCE_ROLES.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="flex min-h-[154px] flex-col justify-between rounded-[16px] border border-[#E3ECEC] bg-white p-5 shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5">
                  <Icon />
                </span>
                <h3 className="text-[14px] font-bold leading-[19px] text-[#07282C]">
                  {title}
                </h3>
              </div>

              <p className="mt-5 text-[12px] leading-[18px] text-[#51696B]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
