import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ChecklistRegistryIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3 4.25h1.25M7 4.25h6M3 8h1.25M7 8h6M3 11.75h1.25M7 11.75h6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EventIdCycleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M3.25 6.5a5 5 0 0 1 8.8-2.15M12.75 9.5a5 5 0 0 1-8.8 2.15"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M12.25 2.5v2.25H10M3.75 13.5v-2.25H6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AttemptSendIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M13.5 2.5 2.75 7.25l4.5 1.75 1.75 4.5L13.5 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M7.25 9 13.5 2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VersionTagDocIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.25 2.25h5.25l2.25 2.25v9.25H4.25V2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 8h3M6.5 10.5h2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CodeBracketsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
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

const ENVELOPE_FIELD_NOTES = [
  {
    code: "event_id",
    description: "stays the same across retries and replays",
    Icon: EventIdCycleIcon,
  },
  {
    code: "attempt_id",
    description: "new for each delivery try",
    Icon: AttemptSendIcon,
  },
  {
    code: "version",
    description: "the schema version, deprecated with notice",
    Icon: VersionTagDocIcon,
  },
] as const;

const CONCEPTUAL_ENVELOPE_LINES = [
  "{",
  '  "event_id": "evt_example",',
  '  "type": "example.created",',
  '  "version": "vX",',
  '  "occurred_at": "2026-01-01T00:00:00Z",',
  '  "attempt_id": "att_example_1",',
  '  "data": {}',
  "}",
] as const;

/** Section 04 — EVENT TYPES & ENVELOPE SCHEMA */
export default function WebhooksEventTypesAndSchema() {
  return (
    <section
      id="event-envelope"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={`${CONTAINER} space-y-12 lg:space-y-14`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,515fr)_minmax(0,585fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Event types
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              The event registry isn&apos;t
              <br />
              published yet
            </h2>

            <p className="mt-4 max-w-[490px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Event types will be listed here once engineering validates the
              event registry. Each one will have a description, a version, when
              it fires, its scope and what it excludes.
            </p>

            <div className="mt-6 flex w-full max-w-[490px] items-start gap-3.5 rounded-[14px] border border-[#E3ECEC] bg-[#FAFDFD] p-4 shadow-[0_2px_10px_rgba(7,40,44,0.03)]">
              <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#EAF5F4]">
                <ChecklistRegistryIcon />
              </span>
              <div>
                <h3 className="text-[13.5px] font-bold leading-[18px] text-[#07282C]">
                  No event types listed
                </h3>
                <p className="mt-1 text-[12px] leading-[18px] text-[#51696B]">
                  Unpublished types and counts are never shown. Any example
                  below is conceptual and isn&apos;t a production schema.
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-[585/370] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/webhooks/5.png"
              alt="Engineering team members discussing webhook event schemas and workflow notes in a meeting room"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="rounded-[24px] bg-[#062428] p-6 text-white shadow-[0_16px_44px_rgba(6,36,40,0.14)] sm:p-10 lg:rounded-[32px] lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,480fr)_minmax(0,550fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Envelope &amp; schema
              </p>

              <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                A logical event, and
                <br />
                each attempt to
                <br />
                deliver it
              </h2>

              <p className="mt-4 max-w-[460px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
                An event keeps the same ID across every attempt, and each
                attempt has its own ID. Payloads carry only approved, minimal
                data.
              </p>

              <ul className="mt-6 space-y-3.5 text-[12.5px] leading-[18px]">
                {ENVELOPE_FIELD_NOTES.map(({ code, description, Icon }) => (
                  <li key={code} className="flex items-start gap-2.5">
                    <Icon />
                    <p className="text-[#9EB7B9]">
                      <code className="font-mono text-[12.5px] font-bold text-white">
                        {code}
                      </code>
                      : {description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-white/10 bg-[#0A2E33] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-[6px] bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#C9DADB]">
                  Conceptual · Not a production schema
                </span>
                <CodeBracketsIcon />
              </div>

              <pre className="mt-4 overflow-x-auto font-mono text-[12px] leading-[20px] text-[#E3ECEC] sm:text-[12.5px]">
                <code>{CONCEPTUAL_ENVELOPE_LINES.join("\n")}</code>
              </pre>

              <p className="mt-4 text-[11px] leading-[16px] text-[#6D8A8D]">
                Fake identifiers only. Real field lists depend on data-class and
                rights review.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
