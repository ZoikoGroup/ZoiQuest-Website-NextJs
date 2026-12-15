import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

type TreatmentTone = "delivered" | "retryable" | "final";
type AttemptStatusTone = "failed" | "queued";

interface RetryPolicyRow {
  response: string;
  treatment: string;
  tone: TreatmentTone;
  outcome: string;
  Icon: () => React.JSX.Element;
}

interface AttemptHistoryItem {
  attemptId: string;
  status: string;
  tone: AttemptStatusTone;
}

function SuccessCheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m3.5 8.25 3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TimeoutSlashIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#8FA9AC]"
    >
      <circle
        cx="8"
        cy="8.5"
        r="4.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M8 6v2.5l1.5 1M6.75 2.25h2.5M2.75 3.25l10.5 10.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RateLimitGaugeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#6B8284]"
    >
      <path
        d="M2.75 11.25a5.5 5.5 0 1 1 10.5 0"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="m8 8.5 2.5-2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FinalCrossIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#6B8284]"
    >
      <path
        d="m4.75 4.75 6.5 6.5m0-6.5-6.5 6.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExhaustedBanIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#6B8284]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m4.15 4.15 7.7 7.7"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WarningTriangleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#B45309]"
    >
      <path
        d="M8 2.5 13.75 12.5a1 1 0 0 1-.87 1.5H3.12a1 1 0 0 1-.87-1.5L8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M8 6v3.25M8 11.5h.01"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

const RETRY_POLICY_ROWS: readonly RetryPolicyRow[] = [
  {
    response: "2xx success",
    treatment: "Delivered",
    tone: "delivered",
    outcome: "Attempt recorded as acknowledged.",
    Icon: SuccessCheckIcon,
  },
  {
    response: "Timeout or 5xx",
    treatment: "Retryable",
    tone: "retryable",
    outcome: "Retried with backoff. [OWNER-SIGNED POLICY].",
    Icon: TimeoutSlashIcon,
  },
  {
    response: "429 too many requests",
    treatment: "Retryable",
    tone: "retryable",
    outcome: "Honours your retry header where the policy allows.",
    Icon: RateLimitGaugeIcon,
  },
  {
    response: "Other 4xx",
    treatment: "Final",
    tone: "final",
    outcome: "Not retried automatically. Eligible for review and replay.",
    Icon: FinalCrossIcon,
  },
  {
    response: "Attempts used up",
    treatment: "Final",
    tone: "final",
    outcome: "Marked failed, with a safe error category and a reference ID.",
    Icon: ExhaustedBanIcon,
  },
] as const;

const TREATMENT_BADGE_CLASSES: Record<TreatmentTone, string> = {
  delivered: "border-[#B8E6E1] bg-[#E8F8F6] text-[#0E7A72]",
  retryable: "border-[#F3DFAD] bg-[#FDF6E4] text-[#A46B00]",
  final: "border-[#F3C8C2] bg-[#FDECE9] text-[#B5473A]",
};

const ATTEMPT_HISTORY: readonly AttemptHistoryItem[] = [
  {
    attemptId: "att_example_1",
    status: "Failed · timeout",
    tone: "failed",
  },
  {
    attemptId: "att_example_2",
    status: "Failed · 5xx",
    tone: "failed",
  },
  {
    attemptId: "att_example_3 · replay",
    status: "Queued",
    tone: "queued",
  },
] as const;

/** Section 09 — RETRIES & REPLAY CONTROLS */
export default function WebhooksRetriesAndReplay() {
  return (
    <section
      id="retries-replay"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={`${CONTAINER} space-y-12 lg:space-y-14`}>
        <div>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,520fr)_minmax(0,580fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Retries
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                Bounded retries, published
                <br />
                once they&apos;re measured
              </h2>

              <p className="mt-3.5 max-w-[495px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
                Failed deliveries may be retried under a published, bounded
                policy. Attempt counts and backoff timings appear only after
                they&apos;ve been observed and signed off.
              </p>
            </div>

            <div className="relative aspect-[580/355] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
              <Image
                src="/images/webhooks/14.png"
                alt="Engineers monitoring webhook retry attempts and response metrics on displays"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#062428] text-[12px] font-bold leading-[18px] text-white">
                    <th className="w-[29%] px-5 py-3.5">Receiver response</th>
                    <th className="w-[21%] px-5 py-3.5">Treated as</th>
                    <th className="w-[50%] px-5 py-3.5">What would happen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF3F3] text-[12px] leading-[18px]">
                  {RETRY_POLICY_ROWS.map(
                    ({ response, treatment, tone, outcome, Icon }) => (
                      <tr
                        key={response}
                        className="transition-colors hover:bg-[#FAFDFD]"
                      >
                        <td className="px-5 py-3.5 font-bold text-[#07282C]">
                          <div className="flex items-center gap-2.5">
                            <Icon />
                            <span>{response}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold leading-[14px] ${TREATMENT_BADGE_CLASSES[tone]}`}
                          >
                            {treatment}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-[#51696B]">
                          {outcome}
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 text-[11px] leading-[16px] text-[#8FA9AC]">
            Error details never include your endpoint&apos;s full response body
            or full URL.
          </p>
        </div>

        <div className="rounded-[24px] bg-[#EEF6F5] p-6 sm:p-10 lg:rounded-[32px] lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,480fr)_minmax(0,550fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Replay controls
              </p>

              <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                A replay is a new
                <br />
                attempt for the same
                <br />
                event
              </h2>

              <p className="mt-4 max-w-[460px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
                Redelivery creates a new attempt ID but keeps the original event
                ID, so your duplicate check still works. Replays need an
                authorized person and a stated reason, and they&apos;re never
                one-click.
              </p>

              <div className="mt-6 flex w-full max-w-[460px] items-start gap-3 rounded-[12px] border border-[#F3DFAD] bg-[#FDF8EA] p-4">
                <WarningTriangleIcon />
                <div>
                  <h3 className="text-[12.5px] font-bold leading-[17px] text-[#92400E]">
                    Watch for duplicate effects
                  </h3>
                  <p className="mt-0.5 text-[11.5px] leading-[17px] text-[#B45309]">
                    If your receiver isn&apos;t idempotent, a replay could
                    repeat a side effect.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-[#E3ECEC] bg-white p-5 shadow-[0_12px_32px_rgba(7,40,44,0.06)] sm:p-6">
              <p className="text-[10px] font-bold uppercase leading-[14px] tracking-[0.12em] text-[#8FA9AC]">
                Attempt history · Synthetic
              </p>

              <p className="mt-1.5 font-mono text-[13px] font-bold leading-[18px] text-[#07282C]">
                evt_example
              </p>

              <div className="mt-4 space-y-2.5">
                {ATTEMPT_HISTORY.map(({ attemptId, status, tone }) => {
                  const isQueued = tone === "queued";

                  return (
                    <div
                      key={attemptId}
                      className={`flex items-center justify-between gap-3 rounded-[10px] px-4 py-3 ${
                        isQueued
                          ? "border border-[#00C8B8] bg-[#F2FBFA]"
                          : "border border-[#EDF3F3] bg-[#FAFDFD]"
                      }`}
                    >
                      <span className="font-mono text-[12px] font-medium leading-[16px] text-[#07282C]">
                        {attemptId}
                      </span>

                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold leading-[14px] ${
                          isQueued
                            ? "bg-[#D9F5F2] text-[#0E7A72]"
                            : "bg-[#FDECE9] text-[#B5473A]"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-[11px] leading-[16px] text-[#7D9294]">
                &lsquo;Queued&rsquo; means the attempt is waiting to be sent.
                It&apos;s not a success, and nothing is reported as delivered
                until your endpoint acknowledges it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
