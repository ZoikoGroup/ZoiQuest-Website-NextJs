import { CONTAINER } from "@/components/rank-tracking/ui";

function InformationalBookIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 4.25C6.8 3.3 4.8 3 2.5 3.25v8.5c2.3-.25 4.3.05 5.5 1m0-8.5c1.2-.95 3.2-1.25 5.5-1v8.5c-2.3-.25-4.3.05-5.5 1m0-8.5v8.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavigationalCompassIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m10.25 5.75-1.5 3.5-3.5 1.5 1.5-3.5 3.5-1.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CommercialScaleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.5v11M4.5 13.5h7M3 5.25h10M4.5 5.25 2.75 9a1.85 1.85 0 0 0 3.5 0L4.5 5.25Zm7 0L9.75 9a1.85 1.85 0 0 0 3.5 0L11.5 5.25Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TransactionalCartIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.25 3h1.5l1.4 6.25h6.6l1.25-4.5H4.4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6" cy="12.25" r="1" fill="currentColor" />
      <circle cx="11" cy="12.25" r="1" fill="currentColor" />
    </svg>
  );
}

function LocalPinIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 13.75s4.25-3.85 4.25-7.25a4.25 4.25 0 1 0-8.5 0c0 3.4 4.25 7.25 4.25 7.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle
        cx="8"
        cy="6.5"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

const SEARCH_INTENTS = [
  {
    title: "Informational",
    example: "\u201chow do trail shoes fit\u201d",
    description: "Often questions, guides and featured answers.",
    Icon: InformationalBookIcon,
  },
  {
    title: "Navigational",
    example: "\u201c[brand] login\u201d",
    description: "Usually the brand\u2019s own site first.",
    Icon: NavigationalCompassIcon,
  },
  {
    title: "Commercial",
    example: "\u201cbest trail shoes\u201d",
    description: "Reviews, comparisons and products.",
    Icon: CommercialScaleIcon,
  },
  {
    title: "Transactional",
    example: "\u201cbuy trail shoes size 10\u201d",
    description: "Products, shops and often ads.",
    Icon: TransactionalCartIcon,
  },
  {
    title: "Local",
    example: "\u201crunning store near me\u201d",
    description: "Maps and nearby businesses.",
    Icon: LocalPinIcon,
  },
] as const;

/** Section 03 — SEARCH INTENT (Why the layout changes with the question) */
export default function SerpAnalysisSearchIntent() {
  return (
    <section
      id="search-intent"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Search intent
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[40px]">
              Why the layout changes with
              <br />
              the question
            </h2>
          </div>

          <p className="max-w-[435px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            What someone is trying to do shapes the features that tend to
            appear. These are common patterns, not predictions.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-5">
          {SEARCH_INTENTS.map(({ title, example, description, Icon }) => (
            <article
              key={title}
              className="flex min-h-[168px] flex-col rounded-[16px] border border-[#E3ECEC] bg-white p-5 shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
            >
              <Icon />

              <h3 className="mt-3 text-[15px] font-bold leading-[20px] text-[#07282C]">
                {title}
              </h3>

              <p className="mt-1 font-mono text-[11px] font-semibold leading-[16px] text-[#0E7A72]">
                {example}
              </p>

              <p className="mt-2.5 text-[12px] leading-[18px] text-[#51696B]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
