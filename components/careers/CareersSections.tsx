import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function WhySearchIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="7.25"
        cy="7.25"
        r="4.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m10.5 10.5 2.75 2.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WhyCheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m5.5 8.25 1.65 1.65 3.35-3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhyUsersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="6" cy="5.5" r="2" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="11" cy="6" r="1.6" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M2.5 13c0-1.85 1.6-3 3.5-3s3.5 1.15 3.5 3M9.5 13c.2-1.45 1.35-2.4 2.75-2.4 1.15 0 2.15.65 2.5 1.65"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const WHY_ZOIQUEST_POINTS = [
  { label: "Hard problems in search and AI discovery", Icon: WhySearchIcon },
  { label: "A culture of evidence over opinion", Icon: WhyCheckIcon },
  { label: "Small teams with real ownership", Icon: WhyUsersIcon },
] as const;

function ValueCheckIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle cx="9" cy="9" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m6.25 9.25 1.85 1.85 3.65-3.9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ValueAccessibilityIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle cx="9" cy="4" r="1.35" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M4.75 7h8.5M9 7v3.75m0 0-2.25 4.25m2.25-4.25 2.25 4.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ValueLockIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <rect
        x="3.75"
        y="8"
        width="10.5"
        height="7.25"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M6 8V6a3 3 0 1 1 6 0v2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ValueFlagIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.25 15.25V3.25m0 0h8.5l-1.75 3.25 1.75 3.25h-8.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ValueBulbIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M6.5 13.5h5M7.25 15.5h3.5M9 2.75a4.25 4.25 0 0 0-2.5 7.65c.55.4.85.95.95 1.6h3.1c.1-.65.4-1.2.95-1.6A4.25 4.25 0 0 0 9 2.75Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ValueHeartIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M9 14.5s-5.25-3.2-5.25-7A3.15 3.15 0 0 1 9 5.3a3.15 3.15 0 0 1 5.25 2.2c0 3.8-5.25 7-5.25 7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SIX_VALUES = [
  {
    title: "Evidence before claims",
    description: "We say what we know, and what we don\u2019t.",
    Icon: ValueCheckIcon,
  },
  {
    title: "Built for everyone",
    description: "Accessibility is part of the work, not an extra.",
    Icon: ValueAccessibilityIcon,
  },
  {
    title: "Privacy by default",
    description: "We treat customer data as if it were our own.",
    Icon: ValueLockIcon,
  },
  {
    title: "Ownership",
    description: "Small teams own problems from start to finish.",
    Icon: ValueFlagIcon,
  },
  {
    title: "Curiosity",
    description: "We ask why, and test before we assume.",
    Icon: ValueBulbIcon,
  },
  {
    title: "Kindness",
    description: "Direct feedback, delivered with care.",
    Icon: ValueHeartIcon,
  },
] as const;

function TeamDesignIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m9.75 3.25 3 3-6.75 6.75H3v-3l6.75-6.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TeamEngineeringIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m5.5 5.5-2.5 2.5 2.5 2.5M10.5 5.5 13 8l-2.5 2.5M9 4l-2 8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TeamDataIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M6.25 2.75h3.5M8 2.75v3.5L4.5 12.25a1 1 0 0 0 .85 1.5h5.3a1 1 0 0 0 .85-1.5L8 6.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TeamTrustIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 13 4.5v4.25c0 2.9-2.1 5.1-5 5.75-2.9-.65-5-2.85-5-5.75V4.5L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m6.25 8.25 1.15 1.15 2.45-2.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TeamContentIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 3.75A1.25 1.25 0 0 1 3.75 2.5H7.5v10.75H3.75A1.25 1.25 0 0 1 2.5 12V3.75ZM13.5 3.75A1.25 1.25 0 0 0 12.25 2.5H8.5v10.75h3.75A1.25 1.25 0 0 0 13.5 12V3.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TeamSalesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 6.5 5.5 4l3 2 3-2 2 2.5-3 3-2-1.25L6.5 9.5l-4-3Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TEAMS = [
  {
    title: "Product & design",
    description: "Shape clear, accessible tools people trust.",
    image: "/images/careers/3.png",
    imageAlt: "Designers reviewing interface sketches and wireframes together",
    Icon: TeamDesignIcon,
  },
  {
    title: "Engineering",
    description: "Build reliable, secure, well-tested systems.",
    image: "/images/careers/4.png",
    imageAlt: "Engineers collaborating over technical plans at a studio table",
    Icon: TeamEngineeringIcon,
  },
  {
    title: "Data & research",
    description: "Design methods and keep results honest.",
    image: "/images/careers/5.png",
    imageAlt:
      "Data researchers reviewing charts and models in front of displays",
    Icon: TeamDataIcon,
  },
  {
    title: "Trust & security",
    description: "Protect customers and their data.",
    image: "/images/careers/6.png",
    imageAlt: "Security specialists consulting in front of monitoring boards",
    Icon: TeamTrustIcon,
  },
  {
    title: "Content & education",
    description: "Explain complex ideas in plain words.",
    image: "/images/careers/7.png",
    imageAlt: "Content team reviewing printed drafts around a workstation",
    Icon: TeamContentIcon,
  },
  {
    title: "Sales & customer success",
    description: "Help customers get real value.",
    image: "/images/careers/8.png",
    imageAlt:
      "Sales and customer success colleagues meeting in a conference room",
    Icon: TeamSalesIcon,
  },
] as const;

const WORK_MODELS = [
  {
    title: "Office-based",
    description: "At our Sacramento or London office.",
  },
  {
    title: "Hybrid",
    description: "A mix of office and home, agreed per team.",
  },
  {
    title: "Remote",
    description: "Where the role and local law allow.",
  },
] as const;

const OPEN_ROLE_FILTERS = [
  { label: "Team", value: "All teams" },
  { label: "Location", value: "All locations" },
  { label: "Work model", value: "Any" },
] as const;

const JOB_POSTING_FIELDS = [
  { label: "Team", value: "Data & research" },
  { label: "Location", value: "London, United Kingdom" },
  { label: "Work model", value: "Hybrid \u00b7 2 office days a week" },
  { label: "Salary range", value: "[RANGE], where required or chosen" },
  { label: "Posted", value: "[DATE]" },
  { label: "Closes", value: "[DATE]" },
  { label: "Right to work", value: "Required in the UK" },
] as const;

const HIRING_STEPS = [
  {
    step: "01",
    title: "Apply",
    description: "Through the official site only.",
    highlighted: false,
  },
  {
    step: "02",
    title: "Review",
    description: "A person reads every application.",
    highlighted: false,
  },
  {
    step: "03",
    title: "Intro call",
    description: "A short conversation about the role.",
    highlighted: false,
  },
  {
    step: "04",
    title: "Skills exercise",
    description: "Relevant, time-limited, never unpaid real work.",
    highlighted: false,
  },
  {
    step: "05",
    title: "Interviews",
    description: "Meet the team you\u2019d work with.",
    highlighted: false,
  },
  {
    step: "06",
    title: "Decision",
    description: "An answer either way.",
    highlighted: true,
  },
] as const;

const ACCESSIBLE_APPLICATIONS = [
  {
    title: "Accessible forms",
    description: "Applications work with a keyboard and assistive technology.",
    image: "/images/careers/11.png",
    imageAlt: "Candidate completing an accessible application on a laptop",
  },
  {
    title: "Interview adjustments",
    description: "Captions, extra time, breaks or a different format.",
    image: "/images/careers/12.png",
    imageAlt: "Smiling candidate speaking during a video interview",
  },
  {
    title: "Confidential requests",
    description: "Only the people who need to know will see it.",
    image: "/images/careers/13.png",
    imageAlt: "Hiring manager reviewing confidential printed application notes",
  },
] as const;

const CANDIDATE_PRIVACY_CARDS = [
  {
    title: "Only what\u2019s needed",
    description: "No unnecessary personal details.",
  },
  {
    title: "Kept for a set time",
    description: "[RETENTION PERIOD], then deleted.",
  },
  {
    title: "Seen by the hiring team",
    description: "Not shared outside the process.",
  },
  {
    title: "Your rights",
    description: "Access or deletion via the Privacy center.",
  },
] as const;

const FRAUD_ALERT_ROWS = [
  "No fees, deposits or equipment payments",
  "No interviews by chat app only",
  "Check the role is listed here first",
] as const;

export default function CareersSections() {
  return (
    <>
      {/* 1. Why ZoiQuest — Work that values getting it right (White section) */}
      <section
        id="why-zoiquest"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,510fr)_minmax(0,590fr)] lg:gap-12">
            <div className="relative aspect-[510/405] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/careers/2.png"
                alt="ZoiQuest team members smiling with arms crossed in the office"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Why ZoiQuest
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Work that values getting it
                <br />
                right
              </h2>

              <p className="mt-3 max-w-[500px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Search and AI are changing fast, and so is the noise around
                them. We help teams see what&apos;s really happening, with
                sources, dates and honest limits. That takes people who care
                about accuracy as much as speed.
              </p>

              <ul className="mt-6 space-y-3">
                {WHY_ZOIQUEST_POINTS.map(({ label, Icon }) => (
                  <li key={label} className="flex items-center gap-2.5">
                    <Icon />
                    <span className="text-[12.5px] font-medium leading-[18px] text-[#4A6366]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What we value — Six things we try to live by (Dark #062428 section) */}
      <section
        id="what-we-value"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / What we value
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
              Six things we try to live by
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
              These guide how we build, how we hire and how we treat each other.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
            {SIX_VALUES.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="rounded-[16px] border border-white/10 bg-[#0A2E33] p-5"
              >
                <div className="inline-flex size-9 items-center justify-center rounded-[9px] border border-[#00C8B8]/25 bg-[#00C8B8]/10">
                  <Icon />
                </div>

                <h3 className="mt-4 text-[14.5px] font-bold leading-[20px] text-white">
                  {title}
                </h3>

                <p className="mt-1.5 text-[12px] leading-[18px] text-[#9EB7B9]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our teams — Where you could fit (White section) */}
      <section
        id="our-teams"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Our teams
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Where you could fit
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              The kinds of teams we have. Open roles, when there are any, will
              name their team.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
            {TEAMS.map(({ title, description, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4F4]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <Icon />
                    <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-[12px] leading-[18px] text-[#51696B]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How we work — Work models, stated per role (Soft tint #F5F9F9 section) */}
      <section
        id="how-we-work"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,635fr)_minmax(0,465fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / How we work
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Work models, stated per role
              </h2>

              <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                Each posting says exactly where the role can be done from, and
                whether you need the right to work in a particular country. We
                don&apos;t make blanket promises that might not apply to you.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {WORK_MODELS.map(({ title, description }) => (
                  <article
                    key={title}
                    className="rounded-[14px] border border-[#E3ECEC] bg-white p-4 shadow-[0_3px_12px_rgba(7,40,44,0.03)]"
                  >
                    <h3 className="text-[13px] font-bold leading-[18px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-[16px] text-[#6B8284]">
                      {description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="relative aspect-[465/410] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/careers/9.png"
                alt="Team members collaborating with tablets and laptops in an office"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Open roles — No open roles right now (White section) */}
      <section
        id="open-roles"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Open roles
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                No open roles right now
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              We list only real, current vacancies. When roles open,
              they&apos;ll appear here with their team, location and closing
              date.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,480fr)_minmax(0,206fr)_minmax(0,206fr)_minmax(0,206fr)]">
            <div>
              <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                Search roles
              </label>
              <div className="mt-1.5 flex h-[38px] items-center gap-2.5 rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#7A9193]">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[#7A9193]"
                >
                  <circle
                    cx="7.25"
                    cy="7.25"
                    r="4.25"
                    stroke="currentColor"
                    strokeWidth="1.35"
                  />
                  <path
                    d="m10.5 10.5 2.75 2.75"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="truncate">Job title or keyword</span>
              </div>
            </div>

            {OPEN_ROLE_FILTERS.map(({ label, value }) => (
              <div key={label}>
                <label className="block text-[11px] font-bold leading-[16px] text-[#07282C]">
                  {label}
                </label>
                <div className="mt-1.5 flex h-[38px] items-center rounded-[8px] border border-[#E3ECEC] bg-[#F8FBFB] px-3 text-[12px] text-[#7A9193]">
                  {value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,680fr)_minmax(0,420fr)]">
            <div className="flex min-h-[250px] flex-col items-center justify-center rounded-[18px] border border-dashed border-[#CBE0DF] bg-[#F7FBFA] px-6 py-10 text-center">
              <div className="inline-flex size-10 items-center justify-center rounded-[10px] border border-[#DCEAE8] bg-white shadow-[0_2px_8px_rgba(7,40,44,0.04)]">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#0E7A72]"
                >
                  <rect
                    x="3"
                    y="6"
                    width="14"
                    height="10.5"
                    rx="1.75"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M7 6V4.5A1.5 1.5 0 0 1 8.5 3h3A1.5 1.5 0 0 1 13 4.5V6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </div>

              <h3 className="mt-4 text-[16px] font-bold leading-[22px] text-[#07282C]">
                No vacancies are open at the moment
              </h3>

              <p className="mt-1.5 max-w-[400px] text-[12px] leading-[18px] text-[#6B8284]">
                Please check back later. We don&apos;t collect CVs for roles
                that don&apos;t exist, so there&apos;s no general application
                form.
              </p>
            </div>

            <div className="relative min-h-[250px] w-full overflow-hidden rounded-[18px] bg-[#DCE6E8] shadow-[0_8px_24px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/careers/10.png"
                alt="Diverse team smiling together in an office corridor"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Inside a posting — Every posting tells you the essentials (Soft tint #F5F9F9 section) */}
      <section
        id="inside-a-posting"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,450fr)_minmax(0,650fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Inside a posting
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Every posting tells you
                <br />
                the essentials
              </h2>

              <p className="mt-3 max-w-[410px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                Team, location, work model, dates and, where required, pay, all
                up front. Benefits vary by country and are listed in each
                posting, not promised in general.
              </p>

              <ul className="mt-6 space-y-2.5 text-[12px] font-medium leading-[18px] text-[#4A6366]">
                <li className="flex items-center gap-2.5">
                  <span className="font-bold text-[#0E7A72]">&check;</span>
                  <span>A clear closing date</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="font-bold text-[#0E7A72]">&check;</span>
                  <span>Exact location and eligibility</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="font-bold text-[#0E7A72]">&check;</span>
                  <span>What the role involves, in plain words</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_12px_34px_rgba(7,40,44,0.05)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#7A9193]">
                  Job posting &middot; Layout example
                </p>
                <span className="inline-flex items-center rounded-full border border-[#F3D8CE] bg-[#FDECE5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#B85435]">
                  Not a real vacancy
                </span>
              </div>

              <h3 className="mt-3 text-[18px] font-extrabold leading-[24px] tracking-[-0.02em] text-[#07282C]">
                Research Analyst, Search Data
              </h3>

              <dl className="mt-4 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3] text-[11.5px] leading-[18px]">
                {JOB_POSTING_FIELDS.map(({ label, value }) => (
                  <div
                    key={label}
                    className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="text-[#7A9193]">{label}</dt>
                    <dd className="font-semibold text-[#07282C]">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5">
                <span className="inline-flex h-[34px] cursor-not-allowed items-center justify-center rounded-full bg-[#EBF1F1] px-4 text-[11px] font-semibold text-[#8FA9AC]">
                  Apply (example only)
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How we hire — A clear, respectful process (Dark #062428 section) */}
      <section
        id="how-we-hire"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / How we hire
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                A clear, respectful process
              </h2>
            </div>

            <p className="max-w-[445px] text-[13px] leading-[20px] text-[#9EB7B9] sm:text-[14px] sm:leading-[22px]">
              Each posting confirms its exact steps. We aim to keep you informed
              at every stage.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-6">
            {HIRING_STEPS.map(({ step, title, description, highlighted }) => (
              <article
                key={step}
                className={`flex flex-col justify-between rounded-[16px] border p-4 ${
                  highlighted
                    ? "border-[#2B7C78] bg-[#144D52]"
                    : "border-white/10 bg-[#0A2E33]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-7 items-center justify-center rounded-[7px] border border-[#00C8B8]/25 bg-[#00C8B8]/10 font-mono text-[10.5px] font-bold text-[#00C8B8]">
                      {step}
                    </span>
                    <span className="font-mono text-[10.5px] text-[#8FA9AC]">
                      {step}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[13.5px] font-bold leading-[18px] text-white">
                    {title}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-[16px] text-[#9EB7B9]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Accessible applications — Tell us what you need (White section) */}
      <section
        id="accessible-applications"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Accessible applications
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Tell us what you need
              </h2>
            </div>

            <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
              Adjustments are available at every stage. Asking for one never
              counts against you.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:mt-10">
            {ACCESSIBLE_APPLICATIONS.map(
              ({ title, description, image, imageAlt }) => (
                <article
                  key={title}
                  className="relative aspect-[16/13] w-full overflow-hidden rounded-[20px] bg-[#062428] shadow-[0_10px_28px_rgba(7,40,44,0.1)]"
                >
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062428] via-[#062428]/55 to-transparent"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="text-[15px] font-bold leading-[20px] text-white">
                      {title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-[17px] text-[#CBE3E4]">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 9. Candidate privacy — Your application data, handled carefully (Soft tint #F5F9F9 section) */}
      <section
        id="candidate-privacy"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,480fr)_minmax(0,620fr)] lg:gap-12">
            <div className="relative aspect-[480/405] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/careers/14.png"
                alt="Empty modern office floor representing private and secure candidate data handling"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Candidate privacy
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Your application data, handled
                <br />
                carefully
              </h2>

              <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                We collect only what&apos;s needed to assess your application,
                keep it for a set period and then delete it. The candidate
                privacy notice explains exactly how.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CANDIDATE_PRIVACY_CARDS.map(({ title, description }) => (
                  <article
                    key={title}
                    className="rounded-[14px] border border-[#E3ECEC] bg-white p-4 shadow-[0_3px_12px_rgba(7,40,44,0.03)]"
                  >
                    <h3 className="text-[12.5px] font-bold leading-[17px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-[16px] text-[#6B8284]">
                      {description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Recruitment fraud alert — We never ask candidates for money (White section with warm alert card) */}
      <section
        id="recruitment-fraud-alert"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="rounded-[24px] border border-[#F5E0D7] bg-[#FDF4EF] px-6 py-9 sm:rounded-[28px] sm:px-10 sm:py-11 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,510fr)_minmax(0,530fr)] lg:gap-12">
              <div>
                <p className="text-[12px] font-semibold leading-[16px] tracking-[0.01em] text-[#9E472A]">
                  / Recruitment fraud alert
                </p>

                <h2 className="mt-2.5 text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#4A1C0E] sm:text-[34px] lg:text-[38px]">
                  We never ask candidates for
                  <br />
                  money
                </h2>

                <p className="mt-3 max-w-[450px] text-[12.5px] leading-[19px] text-[#7A4B3B] sm:text-[13px] sm:leading-[20px]">
                  Scammers sometimes pose as recruiters. Genuine ZoiQuest roles
                  appear on this page, and our recruiters only email from
                  [OFFICIAL DOMAIN].
                </p>
              </div>

              <div className="space-y-3">
                {FRAUD_ALERT_ROWS.map((row) => (
                  <div
                    key={row}
                    className="flex items-center gap-3 rounded-[12px] border border-[#F2DCD2] bg-white px-4 py-3.5 text-[12px] font-semibold text-[#3A1E15] shadow-[0_2px_8px_rgba(74,28,14,0.03)]"
                  >
                    <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-[#B85435] text-[10px] font-bold text-[#B85435]">
                      !
                    </span>
                    <span>{row}</span>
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
