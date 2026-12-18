import { CONTAINER } from "@/components/rank-tracking/ui";

function DefineQuestionIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="0.9" fill="currentColor" />
    </svg>
  );
}

function SetContextIcon() {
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

function RecordPageIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 5.25A1.25 1.25 0 0 1 3.75 4h1.3l.9-1.25h4.1l.9 1.25h1.3A1.25 1.25 0 0 1 13.5 5.25v6.5A1.25 1.25 0 0 1 12.25 13h-8.5A1.25 1.25 0 0 1 2.5 11.75v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

function LabelResultIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.75"
        y="3.25"
        width="10.5"
        height="9.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.25 6.25h1.5M8.25 6.25h2.5M5.25 9.75h1.5M8.25 9.75h2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CompareCarefullyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="4.5"
        cy="4.25"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle
        cx="11.5"
        cy="11.75"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M4.5 5.75v4.5a1.5 1.5 0 0 0 1.5 1.5h2.5M7 9.75l1.75 2L7 13.75M11.5 10.25v-4.5a1.5 1.5 0 0 0-1.5-1.5H7.5M9 6.25l-1.75-2L9 2.25"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DecideWithPeopleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#C9ECE9]"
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

const SERP_ANALYSIS_STEPS = [
  {
    step: "01",
    title: "Define the question",
    description: "What are you trying to learn?",
    highlighted: false,
    Icon: DefineQuestionIcon,
  },
  {
    step: "02",
    title: "Set the context",
    description: "Engine, location, language, device.",
    highlighted: false,
    Icon: SetContextIcon,
  },
  {
    step: "03",
    title: "Record the page",
    description: "With the exact time it was captured.",
    highlighted: false,
    Icon: RecordPageIcon,
  },
  {
    step: "04",
    title: "Label each result",
    description: "Organic, feature or ad.",
    highlighted: false,
    Icon: LabelResultIcon,
  },
  {
    step: "05",
    title: "Compare carefully",
    description: "Only like-for-like contexts.",
    highlighted: false,
    Icon: CompareCarefullyIcon,
  },
  {
    step: "06",
    title: "Decide with people",
    description: "Review before acting.",
    highlighted: true,
    Icon: DecideWithPeopleIcon,
  },
] as const;

/** Section 04 — HOW SERP ANALYSIS WORKS (Six steps to read a results page well) */
export default function SerpAnalysisHowItWorks() {
  return (
    <section
      id="how-serp-analysis-works"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[700px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / How SERP analysis works
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[40px]">
            Six steps to read a results page well
          </h2>

          <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            A careful process from question to decision. It doesn&apos;t replace
            human judgement.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-10 lg:grid-cols-6">
          {SERP_ANALYSIS_STEPS.map(
            ({ step, title, description, highlighted, Icon }) => (
              <article
                key={step}
                className={`flex min-h-[192px] flex-col justify-between rounded-[16px] p-5 ${
                  highlighted
                    ? "border border-[#0B4A50] bg-[#0B4A50] text-white shadow-[0_12px_28px_rgba(7,40,44,0.18)]"
                    : "border border-[#E3ECEC] bg-white text-[#07282C] shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex size-8 items-center justify-center rounded-[8px] ${
                        highlighted ? "bg-white/15" : "bg-[#EAF5F4]"
                      }`}
                    >
                      <Icon />
                    </span>

                    <span
                      className={`font-mono text-[11px] font-semibold leading-[14px] ${
                        highlighted ? "text-[#A7D8D9]" : "text-[#0E7A72]"
                      }`}
                    >
                      {step}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-[14.5px] font-bold leading-[19px] ${
                      highlighted ? "text-white" : "text-[#07282C]"
                    }`}
                  >
                    {title}
                  </h3>
                </div>

                <p
                  className={`mt-4 text-[12px] leading-[17px] ${
                    highlighted ? "text-[#CBE3E4]" : "text-[#51696B]"
                  }`}
                >
                  {description}
                </p>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
