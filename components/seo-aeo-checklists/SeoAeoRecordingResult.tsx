import { CONTAINER } from "@/components/rank-tracking/ui";

type ResultBadgeTone =
  | "not-assessed"
  | "pass"
  | "fail"
  | "blocked"
  | "not-applicable";

interface ResultStateCard {
  label: string;
  description: string;
  tone: ResultBadgeTone;
  Icon: () => React.JSX.Element;
}

function NotAssessedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0"
    >
      <circle
        cx="8"
        cy="8"
        r="5.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeDasharray="2.2 2.2"
      />
    </svg>
  );
}

function PassCircleCheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0"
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

function FailCircleCrossIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m6.25 6.25 3.5 3.5m0-3.5-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BlockedPauseCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M6.75 6v4M9.25 6v4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NotApplicableMinusCircleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M5.75 8h4.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const RESULT_STATE_CARDS: readonly ResultStateCard[] = [
  {
    label: "Not assessed",
    description: "The default. Nobody has checked yet.",
    tone: "not-assessed",
    Icon: NotAssessedIcon,
  },
  {
    label: "Pass",
    description: "You saw the condition and noted the date.",
    tone: "pass",
    Icon: PassCircleCheckIcon,
  },
  {
    label: "Fail",
    description: "It needs fixing. Note what\u2019s wrong.",
    tone: "fail",
    Icon: FailCircleCrossIcon,
  },
  {
    label: "Blocked",
    description: "You couldn\u2019t check it. Say what stopped you.",
    tone: "blocked",
    Icon: BlockedPauseCircleIcon,
  },
  {
    label: "Not applicable",
    description: "Doesn\u2019t apply to this page. Give the reason.",
    tone: "not-applicable",
    Icon: NotApplicableMinusCircleIcon,
  },
] as const;

const BADGE_TONE_CLASSES: Record<ResultBadgeTone, string> = {
  "not-assessed": "border-[#DCE8EA] bg-[#EAF2F3] text-[#4C6669]",
  pass: "border-[#B8E6E1] bg-[#E3F6F3] text-[#0E7A72]",
  fail: "border-[#F3C8C2] bg-[#FDECE9] text-[#B5473A]",
  blocked: "border-[#F3DFAD] bg-[#FDF5E2] text-[#A46B00]",
  "not-applicable": "border-[#E1E7E8] bg-[#EEF2F3] text-[#667B7E]",
};

/** Section 05 — RECORDING A RESULT (Five results, each with a clear meaning) */
export default function SeoAeoRecordingResult() {
  return (
    <section
      id="recording-a-result"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Recording a result
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Five results, each with a clear
            <br />
            meaning
          </h2>

          <p className="mt-3 text-[13.5px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Every item starts as &ldquo;Not assessed&rdquo;. Nothing is ever
            ticked for you.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
          {RESULT_STATE_CARDS.map(({ label, description, tone, Icon }) => (
            <article
              key={label}
              className="flex min-h-[154px] flex-col justify-between rounded-[16px] border border-[#E3ECEC] bg-white p-5 shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
            >
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold leading-[14px] ${BADGE_TONE_CLASSES[tone]}`}
                >
                  <Icon />
                  <span>{label}</span>
                </span>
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
