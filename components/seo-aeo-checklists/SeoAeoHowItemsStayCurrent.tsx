import { CONTAINER } from "@/components/rank-tracking/ui";

function SourceChosenBookmarkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.25 2.5h7.5a1 1 0 0 1 1 1v10l-4.75-2.6-4.75 2.6v-10a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ItemDraftedPencilIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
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

function ExpertReviewUserCheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle
        cx="6.25"
        cy="5.25"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.5 13c0-2 1.75-3.35 3.75-3.35S10 11 10 13"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="m10.75 8.25 1.15 1.15 2.35-2.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PublishedBadgeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m5.75 8.15 1.5 1.5 3-3.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReReviewedRefreshIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M13 6.5A5.25 5.25 0 0 0 3.75 5.25M3 9.5a5.25 5.25 0 0 0 9.25 1.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M13 3.5v3h-3M3 12.5v-3h3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const GOVERNANCE_LIFECYCLE_STEPS = [
  {
    step: "01",
    title: "Source chosen",
    description: "Official guidance only.",
    highlighted: false,
    Icon: SourceChosenBookmarkIcon,
  },
  {
    step: "02",
    title: "Item drafted",
    description: "With method, evidence and limits.",
    highlighted: false,
    Icon: ItemDraftedPencilIcon,
  },
  {
    step: "03",
    title: "Expert review",
    description: "By someone who didn\u2019t write it.",
    highlighted: false,
    Icon: ExpertReviewUserCheckIcon,
  },
  {
    step: "04",
    title: "Published",
    description: "With a fixed ID and version.",
    highlighted: false,
    Icon: PublishedBadgeIcon,
  },
  {
    step: "05",
    title: "Re-reviewed",
    description: "When the source changes.",
    highlighted: true,
    Icon: ReReviewedRefreshIcon,
  },
] as const;

/** Section 10 — HOW ITEMS STAY CURRENT (Sourced, reviewed and re-checked when guidance changes) */
export default function SeoAeoHowItemsStayCurrent() {
  return (
    <section
      id="how-items-stay-current"
      className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
            / How items stay current
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
            Sourced, reviewed and re-checked
            <br />
            when guidance changes
          </h2>

          <p className="mt-3 text-[13.5px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
            Search and AI platforms update their guidance often. Each item is
            tied to its source and gets reviewed again when that source changes.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-5">
          {GOVERNANCE_LIFECYCLE_STEPS.map(
            ({ step, title, description, highlighted, Icon }) => (
              <article
                key={step}
                className={`flex min-h-[146px] flex-col justify-between rounded-[16px] p-5 ${
                  highlighted
                    ? "border border-[#2A7F85] bg-[#16585E] shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
                    : "border border-white/10 bg-[#0A2E33]"
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-[10.5px] font-semibold leading-[14px] ${
                      highlighted ? "text-[#A7D8D9]" : "text-[#6D8A8D]"
                    }`}
                  >
                    {step}
                  </p>

                  <div className="mt-2.5 flex items-center gap-2">
                    <Icon />
                    <h3 className="text-[14px] font-bold leading-[19px] text-white">
                      {title}
                    </h3>
                  </div>

                  <p
                    className={`mt-2 text-[12px] leading-[18px] ${
                      highlighted ? "text-[#D4ECEC]" : "text-[#9EB7B9]"
                    }`}
                  >
                    {description}
                  </p>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
