import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function EyeLevelIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.25 9s2.5-4.25 6.75-4.25S15.75 9 15.75 9s-2.5 4.25-6.75 4.25S2.25 9 2.25 9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="1.85" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function CheckCircleLevelIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4" />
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

function BulbLevelIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function VerifiedBadgeIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-white"
    >
      <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4" />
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

const CERTAINTY_LEVELS = [
  {
    level: "Level 1",
    title: "Observed movement",
    description: "One metric, from one source, changed over a defined period.",
    quote: "\u201cClicks fell between two weeks.\u201d",
    darkBadge: false,
    Icon: EyeLevelIcon,
  },
  {
    level: "Level 2",
    title: "Verified event",
    description:
      "Something on record happened, like a redirect or a tag change.",
    quote: "\u201cA redirect went live on [DATE].\u201d",
    darkBadge: false,
    Icon: CheckCircleLevelIcon,
  },
  {
    level: "Level 3",
    title: "Possible contributor",
    description: "A testable idea, with evidence for and against.",
    quote: "\u201cThe redirect may explain part of it.\u201d",
    darkBadge: false,
    Icon: BulbLevelIcon,
  },
  {
    level: "Level 4",
    title: "Demonstrated cause",
    description: "Shown with a suitable design and independent review.",
    quote: "Rare, and never assumed from timing alone.",
    darkBadge: true,
    Icon: VerifiedBadgeIcon,
  },
] as const;

function RoleMarketingIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M12.5 4.25 7.25 6.75H4.25a.75.75 0 0 0-.75.75v1.5a.75.75 0 0 0 .75.75h3l5.25 2.5v-8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RoleSeoIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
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

function RoleAnalystsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 12.5V3.5M2.5 12.5h11M5 9.5l2.5-2.5 2 2 3.5-4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RoleContentIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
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

function RoleAgencyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.25"
        y="4.5"
        width="11.5"
        height="8.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.75 4.5V3.25A1.25 1.25 0 0 1 7 2h2a1.25 1.25 0 0 1 1.25 1.25V4.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RoleDataScienceIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M12.25 3.25H4.25l4 4.75-4 4.75h8"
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
    title: "Marketing leads",
    image: "/images/explain/3.png",
    imageAlt: "Marketing lead reviewing campaign metrics on a desktop monitor",
    Icon: RoleMarketingIcon,
  },
  {
    title: "Technical SEO analysts",
    image: "/images/explain/4.png",
    imageAlt: "Technical SEO analyst holding a printed crawl summary",
    Icon: RoleSeoIcon,
  },
  {
    title: "Search analysts",
    image: "/images/explain/5.png",
    imageAlt: "Search analysts comparing charts in a meeting room",
    Icon: RoleAnalystsIcon,
  },
  {
    title: "Content strategists",
    image: "/images/explain/6.png",
    imageAlt: "Content strategist reviewing performance sheets at her desk",
    Icon: RoleContentIcon,
  },
  {
    title: "Agency analysts",
    image: "/images/explain/7.png",
    imageAlt: "Agency analysts discussing a tablet pie chart",
    Icon: RoleAgencyIcon,
  },
  {
    title: "Data scientists",
    image: "/images/explain/8.png",
    imageAlt: "Data scientist inspecting report charts beside monitors",
    Icon: RoleDataScienceIcon,
  },
] as const;

function MeasureImpressionsIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.25 9s2.5-4.25 6.75-4.25S15.75 9 15.75 9s-2.5 4.25-6.75 4.25S2.25 9 2.25 9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="9" r="1.85" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function MeasureClicksIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="m6.5 5.5 7.5 2.75-3.4 1.35L9.25 13 6.5 5.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 3.5v2M3 5h2M11.5 3.5l-1 1"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MeasureSessionsIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.5 9.5h3l1.75-4.25 3.25 8 2-3.75h3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MeasureCtrIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.5 13.5 13.5 4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle
        cx="5.5"
        cy="5.5"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle
        cx="12.5"
        cy="12.5"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function MeasureCitationsIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.5 6.5h3v3.5c0 1.5-.8 2.5-2.25 3M10.5 6.5h3v3.5c0 1.5-.8 2.5-2.25 3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FIVE_MEASURES = [
  {
    title: "Impressions",
    description: "How often a page appeared in search results.",
    caveat: "Not the same as people noticing it.",
    Icon: MeasureImpressionsIcon,
  },
  {
    title: "Search clicks",
    description: "Clicks counted by the search provider.",
    caveat: "Not the same as website sessions.",
    Icon: MeasureClicksIcon,
  },
  {
    title: "Sessions",
    description: "Visits counted by your analytics setup.",
    caveat: "Depend on tags, consent and attribution.",
    Icon: MeasureSessionsIcon,
  },
  {
    title: "CTR & position",
    description: "Click rate and average position.",
    caveat: "Average position isn\u2019t an exact rank.",
    Icon: MeasureCtrIcon,
  },
  {
    title: "AI citations",
    description: "A source link seen in an AI answer.",
    caveat: "Not an impression, a visit or an endorsement.",
    Icon: MeasureCitationsIcon,
  },
] as const;

const MATCH_LEFT = [
  "Property or site",
  "Aggregation (site, page or query)",
  "Device",
  "Metric definition",
  "Complete date coverage",
] as const;

const MATCH_RIGHT = [
  "Search surface (Search, News, Discover\u2026)",
  "Country",
  "Page or query group",
  "Data rights",
  "Time zone",
] as const;

const RATE_BREAKDOWN_ROWS = [
  {
    metric: "Impressions",
    week1: "1,000",
    week2: "1,400",
    change: "+400 (+40%)",
  },
  { metric: "Clicks", week1: "50", week2: "50", change: "0 (0%)" },
  { metric: "CTR", week1: "5.0%", week2: "3.6%", change: "\u22121.4 pts" },
  {
    metric: "Avg. position",
    week1: "8.2",
    week2: "8.1",
    change: "about the same",
  },
] as const;

const EIGHT_TRAPS = [
  {
    code: "EX-01 \u00b7 SYNTHETIC",
    title: "Today looks like a collapse",
    description:
      "Recent data may be incomplete. Label or exclude unfinished days.",
  },
  {
    code: "EX-02 \u00b7 SYNTHETIC",
    title: "A logging glitch, not a decline",
    description:
      "When the provider reports a data issue, hold any explanation.",
  },
  {
    code: "EX-03 \u00b7 SYNTHETIC",
    title: "CTR falls, position doesn\u2019t",
    description: "Break the rate into impressions and clicks first.",
  },
  {
    code: "EX-04 \u00b7 SYNTHETIC",
    title: "Analytics tag removed",
    description:
      "Sessions drop while search clicks don\u2019t. Check tracking separately.",
  },
  {
    code: "EX-05 \u00b7 SYNTHETIC",
    title: "A site migration",
    description:
      "URLs and canonicals changed. Map old pages to new before comparing.",
  },
  {
    code: "EX-06 \u00b7 SYNTHETIC",
    title: "An update was rolling out",
    description: "Timing overlap is a hypothesis, not proof.",
  },
  {
    code: "EX-07 \u00b7 SYNTHETIC",
    title: "Client data stays separate",
    description:
      "One client\u2019s data is never visible in another\u2019s comparison.",
  },
  {
    code: "EX-08 \u00b7 SYNTHETIC",
    title: "The source revised its numbers",
    description: "An approved explanation is corrected or withdrawn.",
  },
] as const;

const MISSING_DATA_REASONS = [
  { label: "Denied", detail: "No permission to see it." },
  { label: "Stale", detail: "Too old to describe today." },
  { label: "Partial", detail: "Only some of the period." },
  { label: "Suppressed", detail: "Hidden for privacy." },
  { label: "Throttled", detail: "Limited by the source." },
  { label: "No match", detail: "Nothing fit the filter." },
  { label: "Observed zero", detail: "Measured, and truly zero." },
] as const;

const TIMELINE_EVENTS = [
  {
    step: "01",
    title: "Provider data issue",
    description: "Reported by the source.",
    highlighted: false,
  },
  {
    step: "02",
    title: "Official update",
    description: "Dated by the provider.",
    highlighted: false,
  },
  {
    step: "03",
    title: "Site change",
    description: "CMS, robots or index edit.",
    highlighted: false,
  },
  {
    step: "04",
    title: "Redirect or migration",
    description: "Old and new URLs mapped.",
    highlighted: false,
  },
  {
    step: "05",
    title: "Tracking change",
    description: "Tag, consent or setup.",
    highlighted: true,
  },
] as const;

const TWELVE_STEPS_LEFT = [
  { n: "1", text: "Confirm the source, site and metric" },
  { n: "3", text: "Label or exclude incomplete and unusual data" },
  { n: "5", text: "Split by device, country, page, query and search type" },
  { n: "7", text: "Add official update dates as context, not causes" },
  { n: "9", text: "Note uncertainty and any evidence against" },
  { n: "11", text: "Freeze the approved report before sharing it" },
] as const;

const TWELVE_STEPS_RIGHT = [
  { n: "2", text: "Fix the period, time zone and grouping" },
  { n: "4", text: "Work out the absolute change, then the percentage" },
  { n: "6", text: "Check technical, tracking, demand and seasonal factors" },
  { n: "8", text: "Write one hypothesis and at least one alternative" },
  {
    n: "10",
    text: "Have someone else approve a bounded statement, or decide to research, hold or do nothing",
  },
  { n: "12", text: "Correct or withdraw it if the source data changes" },
] as const;

const HYPOTHESIS_ROWS = [
  {
    label: "Candidate",
    colorClass: "text-[#0E7A72]",
    value: "The redirect on [DATE] may have reduced clicks to /guides.",
  },
  {
    label: "Support",
    colorClass: "text-[#0E7A72]",
    value: "Clicks to old URLs fell; new URLs rose by less.",
  },
  {
    label: "Alternative",
    colorClass: "text-[#8A6D1B]",
    value: "A seasonal dip in demand over the same weeks.",
  },
  {
    label: "Against",
    colorClass: "text-[#B85435]",
    value: "Impressions for unrelated pages also fell.",
  },
  {
    label: "Decision",
    colorClass: "text-[#07282C]",
    value: "Research further. No content changes yet.",
  },
] as const;

const RESPONSE_CHIPS = [
  "Research",
  "Monitor",
  "Technical fix",
  "Correction",
  "Hold",
  "No action",
] as const;

export default function ExplainVisibilitySections() {
  return (
    <>
      {/* 1. The core idea — A change isn't its explanation (White section) */}
      <section id="basics" className="w-full bg-white py-14 sm:py-16 lg:py-20">
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,560fr)_minmax(0,540fr)] lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / The core idea
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                A change isn&apos;t its
                <br />
                explanation
              </h2>

              <p className="mt-3 max-w-[490px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                Four levels of certainty, each needing more evidence than the
                last. Most real investigations stop honestly at level 2 or 3.
              </p>

              <div className="mt-7 divide-y divide-[#E3ECEC] border-t border-[#E3ECEC]">
                {CERTAINTY_LEVELS.map(
                  ({ level, title, description, quote, darkBadge, Icon }) => (
                    <div key={level} className="flex items-start gap-4 py-4">
                      <div
                        className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] ${
                          darkBadge
                            ? "bg-[#062428] text-white"
                            : "border border-[#CBE8E4] bg-[#EEF8F7] text-[#0E7A72]"
                        }`}
                      >
                        <Icon />
                      </div>

                      <div>
                        <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#0E7A72]">
                          {level}
                        </p>
                        <h3 className="mt-0.5 text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                          {title}
                        </h3>
                        <p className="mt-1 text-[12px] leading-[18px] text-[#51696B]">
                          {description}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-[#0E7A72]">
                          {quote}
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="relative aspect-[540/620] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/explain/2.png"
                alt="Analyst reviewing printed pie charts and metrics beside a laptop"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who it's for — For anyone asked "why did traffic drop?" (Soft tint #F5F9F9 section) */}
      <section
        id="who-its-for"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          <div className="mx-auto max-w-[740px] text-center">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Who it&apos;s for
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              For anyone asked &ldquo;why did traffic
              <br />
              drop?&rdquo;
            </h2>

            <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Give stakeholders an answer you can defend, including &ldquo;we
              don&apos;t know yet&rdquo;.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:mt-10 lg:grid-cols-6 lg:gap-4">
            {AUDIENCE_ROLES.map(({ title, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_4px_16px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#EEF4F4]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 items-start gap-2 p-3.5">
                  <Icon />
                  <h3 className="text-[11.5px] font-bold leading-[15px] text-[#07282C]">
                    {title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Know your measures — Five numbers that often get confused (Dark #062428 section) */}
      <section
        id="know-your-measures"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Know your measures
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                Five numbers that often get
                <br />
                confused
              </h2>
            </div>

            <p className="max-w-[445px] text-[13px] leading-[20px] text-[#9EB7B9] sm:text-[14px] sm:leading-[22px]">
              Each comes from a different source with its own definition. Mixing
              them is the most common cause of wrong explanations.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
            {FIVE_MEASURES.map(({ title, description, caveat, Icon }) => (
              <article
                key={title}
                className="flex flex-col justify-between rounded-[16px] border border-white/10 bg-[#0A2E33] p-5"
              >
                <div>
                  <div className="inline-flex size-9 items-center justify-center rounded-[9px] border border-[#00C8B8]/25 bg-[#00C8B8]/10">
                    <Icon />
                  </div>

                  <h3 className="mt-4 text-[14px] font-bold leading-[20px] text-white">
                    {title}
                  </h3>

                  <p className="mt-1.5 text-[11.5px] leading-[17px] text-[#9EB7B9]">
                    {description}
                  </p>
                </div>

                <div className="mt-4 flex items-start gap-1.5 text-[10.5px] leading-[15px] text-[#7A9A9D]">
                  <span className="mt-0.5 inline-flex size-3.5 shrink-0 items-center justify-center rounded-full border border-[#7A9A9D]/60 text-[8.5px] font-bold">
                    i
                  </span>
                  <span>{caveat}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Compare fairly & Break it down (White section) */}
      <section
        id="compare-fairly"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Compare fairly sub-block */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,480fr)_minmax(0,620fr)] lg:gap-12">
            <div className="relative aspect-[480/395] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/explain/9.png"
                alt="Analyst presenting comparison charts on a flipboard with sticky notes"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Compare fairly
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Ten things must match
                <br />
                before you compare
              </h2>

              <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                A comparison is only fair when both periods are measured the
                same way. If any of these differ, say so before drawing a
                conclusion.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                <ul className="divide-y divide-[#EDF3F3] border-t border-[#EDF3F3]">
                  {MATCH_LEFT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 py-2.5 text-[12px] leading-[17px] text-[#4A6366]"
                    >
                      <span className="mt-0.5 font-bold text-[#0E7A72]">
                        &check;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="divide-y divide-[#EDF3F3] border-t border-[#EDF3F3]">
                  {MATCH_RIGHT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 py-2.5 text-[12px] leading-[17px] text-[#4A6366]"
                    >
                      <span className="mt-0.5 font-bold text-[#0E7A72]">
                        &check;
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Break it down sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,430fr)_minmax(0,670fr)] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Break it down
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  A falling rate can hide
                  <br />a rising total
                </h2>

                <p className="mt-3 max-w-[410px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                  In this made-up example, click-through rate fell. But
                  impressions grew and clicks held steady, so the page was shown
                  more, not clicked less. Always split a rate into its parts.
                </p>

                <ul className="mt-6 space-y-2.5 text-[12px] leading-[18px] text-[#4A6366]">
                  <li className="flex items-center gap-2.5">
                    <span className="font-bold text-[#0E7A72]">&divide;</span>
                    <span>Look at the numerator and denominator</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="font-bold text-[#0E7A72]">&#9635;</span>
                    <span>Split by device, country and page</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="font-bold text-[#B85435]">&Oslash;</span>
                    <span>
                      Don&apos;t claim position fell when it didn&apos;t
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_12px_34px_rgba(7,40,44,0.05)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#7A9193]">
                    EX-03 &middot; CTR dip, stable position
                  </p>
                  <span className="inline-flex items-center rounded-full border border-[#F3D8CE] bg-[#FDECE5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#B85435]">
                    Synthetic data
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[11.5px]">
                    <thead>
                      <tr className="border-b border-[#EDF3F3] text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#7A9193]">
                        <th className="pb-2.5 pr-4">Metric</th>
                        <th className="pb-2.5 pr-4">Week 1</th>
                        <th className="pb-2.5 pr-4">Week 2</th>
                        <th className="pb-2.5">Change</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EDF3F3]">
                      {RATE_BREAKDOWN_ROWS.map(
                        ({ metric, week1, week2, change }) => (
                          <tr key={metric}>
                            <td className="py-3 pr-4 font-bold text-[#07282C]">
                              {metric}
                            </td>
                            <td className="py-3 pr-4 font-mono text-[#51696B]">
                              {week1}
                            </td>
                            <td className="py-3 pr-4 font-mono text-[#51696B]">
                              {week2}
                            </td>
                            <td className="py-3 font-mono text-[#51696B]">
                              {change}
                            </td>
                          </tr>
                        ),
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="mt-4 rounded-[12px] border border-[#CBE8E4] bg-[#EEF8F7] px-4 py-3 text-[11.5px] leading-[17px] text-[#07282C]">
                  <strong className="font-bold text-[#0E7A72]">
                    Safe summary:
                  </strong>{" "}
                  &ldquo;The page appeared more often. Clicks were steady, so
                  CTR fell.&rdquo;
                </div>

                <p className="mt-2.5 text-[10px] text-[#8FA9AC]">
                  Made-up numbers for teaching. Not ZoiQuest or customer data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Eight example cases & Missing data (Soft tint #F5F9F9 section) */}
      <section
        id="example-cases"
        className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Eight example cases sub-block */}
          <div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Eight example cases
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  Common traps, and the safe
                  <br />
                  response
                </h2>
              </div>

              <p className="max-w-[445px] text-[13.5px] leading-[21px] text-[#51696B] sm:text-[14.5px] sm:leading-[22px]">
                All eight are made up for teaching. They describe situations,
                not findings from real sites.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {EIGHT_TRAPS.map(({ code, title, description }) => (
                <article
                  key={code}
                  className="rounded-[16px] border border-[#E3ECEC] bg-white p-5 shadow-[0_3px_12px_rgba(7,40,44,0.03)]"
                >
                  <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#0E7A72]">
                    {code}
                  </p>
                  <h3 className="mt-2 text-[14px] font-bold leading-[19px] text-[#07282C]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[11.5px] leading-[17px] text-[#51696B]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Missing data sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,620fr)_minmax(0,480fr)] lg:gap-12">
              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Missing data
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  &ldquo;No rows&rdquo; doesn&apos;t mean &ldquo;no
                  <br />
                  searches&rdquo;
                </h2>

                <p className="mt-3 max-w-[540px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                  Queries can be anonymized, filtered or limited by reports.
                  Seven different reasons a value may be empty, and only one of
                  them is a real zero.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {MISSING_DATA_REASONS.map(({ label, detail }) => (
                    <div
                      key={label}
                      className="rounded-[12px] border border-[#E3ECEC] bg-white p-3.5 shadow-[0_2px_8px_rgba(7,40,44,0.03)]"
                    >
                      <h3 className="text-[12px] font-bold leading-[16px] text-[#07282C]">
                        {label}
                      </h3>
                      <p className="mt-1 text-[10.5px] leading-[15px] text-[#6B8284]">
                        {detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative aspect-[480/415] w-full overflow-hidden rounded-[22px] bg-[#DCE6E8] shadow-[0_14px_34px_rgba(7,40,44,0.08)]">
                <Image
                  src="/images/explain/10.png"
                  alt="Analyst checking laptop query logs and printed chart sheets"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Events in context — Put events on the timeline, then test them (Dark #062428 section) */}
      <section
        id="events-in-context"
        className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className={CONTAINER}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Events in context
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                Put events on the timeline,
                <br />
                then test them
              </h2>
            </div>

            <p className="max-w-[445px] text-[13px] leading-[20px] text-[#9EB7B9] sm:text-[14px] sm:leading-[22px]">
              Each event keeps its own date and source. Being close in time to a
              change is context, never a conclusion.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
            {TIMELINE_EVENTS.map(
              ({ step, title, description, highlighted }) => (
                <article
                  key={step}
                  className={`flex flex-col justify-between rounded-[16px] border p-5 ${
                    highlighted
                      ? "border-[#2B7C78] bg-[#144D52]"
                      : "border-white/10 bg-[#0A2E33]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-8 items-center justify-center rounded-[8px] border border-[#00C8B8]/25 bg-[#00C8B8]/10 font-mono text-[11.5px] font-bold text-[#00C8B8]">
                        {step}
                      </span>
                      <span className="font-mono text-[11px] text-[#8FA9AC]">
                        {step}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[14px] font-bold leading-[20px] text-white">
                      {title}
                    </h3>

                    <p className="mt-1.5 text-[11.5px] leading-[17px] text-[#9EB7B9]">
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>

          <div className="mt-6 flex items-center gap-2 text-[11px] text-[#8FA9AC]">
            <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-[#00C8B8]/50 text-[9.5px] font-bold text-[#00C8B8]">
              i
            </span>
            <span>
              For updates, check that the rollout has finished, and allow time
              for follow-up data, before judging its effect.
            </span>
          </div>
        </div>
      </section>

      {/* 7. The method & Challenge the explanation (White section) */}
      <section
        id="the-method"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className={CONTAINER}>
          {/* Twelve steps sub-block */}
          <div>
            <div className="mx-auto max-w-[740px] text-center">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / The method
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Twelve steps from &ldquo;it moved&rdquo; to &ldquo;here&apos;s
                <br />
                what we know&rdquo;
              </h2>

              <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
                A careful, repeatable process. Skipping a step is how
                confident-sounding wrong answers happen.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-x-10 lg:grid-cols-2">
              <ol className="divide-y divide-[#EDF3F3] border-t border-[#EDF3F3]">
                {TWELVE_STEPS_LEFT.map(({ n, text }) => (
                  <li
                    key={n}
                    className="flex items-start gap-3.5 py-3.5 text-[12.5px] leading-[18px] text-[#374F52]"
                  >
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#10535A] font-mono text-[11px] font-bold text-white">
                      {n}
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>

              <ol className="divide-y divide-[#EDF3F3] border-t border-[#EDF3F3]">
                {TWELVE_STEPS_RIGHT.map(({ n, text }) => (
                  <li
                    key={n}
                    className="flex items-start gap-3.5 py-3.5 text-[12.5px] leading-[18px] text-[#374F52]"
                  >
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#10535A] font-mono text-[11px] font-bold text-white">
                      {n}
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Challenge the explanation sub-block */}
          <div className="mt-14 border-t border-[#E3ECEC] pt-14 lg:mt-16 lg:pt-16">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,560fr)_minmax(0,540fr)] lg:gap-12">
              <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-6 shadow-[0_12px_34px_rgba(7,40,44,0.05)] sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#7A9193]">
                    Hypothesis review
                  </p>
                  <span className="inline-flex items-center rounded-full border border-[#F3D8CE] bg-[#FDECE5] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#B85435]">
                    Synthetic
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-[#EDF3F3] border-t border-[#EDF3F3] text-[12px] leading-[18px]">
                  {HYPOTHESIS_ROWS.map(({ label, colorClass, value }) => (
                    <div
                      key={label}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4"
                    >
                      <dt className={`font-bold ${colorClass}`}>{label}</dt>
                      <dd className="text-[#4A6366]">{value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-4 text-[10.5px] leading-[16px] text-[#7A9193]">
                  Reviewed by someone other than the author. Approval
                  doesn&apos;t trigger any automatic edit.
                </p>
              </div>

              <div>
                <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                  / Challenge the explanation
                </p>

                <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                  Every hypothesis gets
                  <br />a challenger
                </h2>

                <p className="mt-3 max-w-[490px] text-[13px] leading-[20px] text-[#51696B] sm:text-[14px] sm:leading-[22px]">
                  Write down the evidence for it, the evidence against it and at
                  least one other explanation. Then choose a proportionate
                  response. Doing nothing is often the right call.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {RESPONSE_CHIPS.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center rounded-full border border-[#CBE0DF] bg-[#F8FCFB] px-3 py-1 text-[11px] font-semibold text-[#0E7A72]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="relative mt-6 aspect-[16/9.5] w-full overflow-hidden rounded-[20px] bg-[#DCE6E8] shadow-[0_12px_30px_rgba(7,40,44,0.08)]">
                  <Image
                    src="/images/explain/11.png"
                    alt="Analyst typing review notes beside printed traffic charts"
                    fill
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
