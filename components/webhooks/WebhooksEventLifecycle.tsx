import { CONTAINER } from "@/components/rank-tracking/ui";

function SourcePulseIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2 8.25h2.6l1.35-3.5 2.1 7 1.45-4.5 1.15 1H14"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PolicyScaleIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M8 2.5v11M4.5 4.25h7M2.5 9.25 4.5 4.25l2 5M9.5 9.25l2-5 2 5M5.5 13.5h5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 9.25a2 2 0 0 0 4 0h-4ZM9.5 9.25a2 2 0 0 0 4 0h-4Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QueueLayersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="m8 2.5 5.5 2.75L8 8 2.5 5.25 8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m2.5 8.25 5.5 2.75 5.5-2.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m2.5 11.25 5.5 2.75 5.5-2.75"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SignatureFingerprintIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.25 6.75a3.75 3.75 0 0 1 7.5 0v2.5a4.5 4.5 0 0 1-1.1 3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M6.25 6.75a1.75 1.75 0 0 1 3.5 0v2.25c0 1.4-.5 2.65-1.35 3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M8 6.75v2.15c0 .95-.3 1.8-.85 2.45M4.5 9.75c0 1.2-.35 2.25-.95 3.1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReceiverInboxIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#C9ECE9]"
    >
      <path
        d="M3.25 3h9.5l1 5.5v4.5H2.25V8.5L3.25 3Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M2.25 8.5h3.25l1 1.75h3l1-1.75h3.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const LIFECYCLE_STEPS = [
  {
    step: "01",
    title: "Source",
    description: "Something changes in a tenant.",
    highlighted: false,
    Icon: SourcePulseIcon,
  },
  {
    step: "02",
    title: "Policy",
    description: "Subscription, scope and data class are checked.",
    highlighted: false,
    Icon: PolicyScaleIcon,
  },
  {
    step: "03",
    title: "Queue",
    description: "Held for delivery, with attempts tracked.",
    highlighted: false,
    Icon: QueueLayersIcon,
  },
  {
    step: "04",
    title: "Signature",
    description: "Signed with key material kept in a vault.",
    highlighted: false,
    Icon: SignatureFingerprintIcon,
  },
  {
    step: "05",
    title: "Your receiver",
    description: "Verifies the delivery, then processes it once.",
    highlighted: true,
    Icon: ReceiverInboxIcon,
  },
] as const;

/** Section 03 — EVENT LIFECYCLE (From something happening to your endpoint) */
export default function WebhooksEventLifecycle() {
  return (
    <section
      id="event-lifecycle"
      className="w-full bg-[#062428] py-16 sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[560px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / Event lifecycle
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[42px]">
              From something happening
              <br />
              to your endpoint
            </h2>
          </div>

          <p className="max-w-[460px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
            This shows the conceptual flow and trust boundaries. The real queue,
            signer and dispatcher would run separately from the interface, and
            policy is enforced on the server.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
          {LIFECYCLE_STEPS.map(
            ({ step, title, description, highlighted, Icon }) => (
              <article
                key={step}
                className={`flex min-h-[188px] flex-col justify-between rounded-[16px] p-5 text-white ${
                  highlighted
                    ? "border border-[#2A7F85] bg-[#16585E] shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
                    : "border border-white/10 bg-[#0A2E33]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`inline-flex size-8 items-center justify-center rounded-[8px] ${
                      highlighted ? "bg-white/15" : "bg-[#0E3F45]"
                    }`}
                  >
                    <Icon />
                  </span>

                  <span
                    className={`text-[11px] font-semibold leading-[14px] ${
                      highlighted ? "text-[#A7D8D9]" : "text-[#6D8A8D]"
                    }`}
                  >
                    {step}
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="text-[15px] font-bold leading-[20px] text-white">
                    {title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[12px] leading-[18px] ${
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
