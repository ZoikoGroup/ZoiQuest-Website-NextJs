import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function EncryptedLockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="3.25"
        y="7.25"
        width="9.5"
        height="6.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.25 7.25V5a2.75 2.75 0 0 1 5.5 0v2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function RequestForgeryNodesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="6.25"
        y="2.25"
        width="3.5"
        height="3.5"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="2.5"
        y="10.25"
        width="3.5"
        height="3.5"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="10"
        y="10.25"
        width="3.5"
        height="3.5"
        rx="0.75"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M8 5.75V8m0 0-3.75 2.25M8 8l3.75 2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RateLimitsGaugeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function RedactionEyeSlashIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 8s2-3.75 5.5-3.75c1.15 0 2.15.4 3 1M13.5 8s-2 3.75-5.5 3.75c-1.15 0-2.15-.4-3-1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M6.75 6.75a1.75 1.75 0 0 0 2.5 2.5M2.75 2.75l10.5 10.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TenantScopingBuildingIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M3.25 13.75V4.5l4.75-2.25 4.75 2.25v9.25M2.25 13.75h11.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 6.25h1.25M8.75 6.25H10M6 9h1.25M8.75 9H10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DataMinimisationScrollIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M5 2.5h6.5a1.25 1.25 0 0 1 1.25 1.25v7.5a2 2 0 0 1-2 2H4.25a1.5 1.5 0 0 1-1.5-1.5V4.5c0-.83.67-1.5 1.5-1.5H5v8.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.25 5.5h3M7.25 8h2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-[18px] shrink-0 text-[#07282C]"
    >
      <path
        d="M3.75 9h10.5m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ManageWebhooksBadgeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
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

function SupportHeadsetIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M3.25 8.5V7.5a4.75 4.75 0 0 1 9.5 0v1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <rect
        x="2"
        y="7.75"
        width="2.25"
        height="3.5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="11.75"
        y="7.75"
        width="2.25"
        height="3.5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M12.75 11.25v1a1.5 1.5 0 0 1-1.5 1.5H9.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PROTECTION_CARDS = [
  {
    title: "Encrypted transport",
    description: "Deliveries go only to HTTPS endpoints.",
    Icon: EncryptedLockIcon,
  },
  {
    title: "Request-forgery protection",
    description:
      "Internal and private addresses are blocked, with DNS rechecked on the server at send time.",
    Icon: RequestForgeryNodesIcon,
  },
  {
    title: "Rate limits & quotas",
    description:
      "They protect your endpoint and the platform. Thresholds will be published once they're measured.",
    Icon: RateLimitsGaugeIcon,
  },
  {
    title: "Redaction",
    description:
      "Logs and support views show metadata only, never payloads or secrets.",
    Icon: RedactionEyeSlashIcon,
  },
  {
    title: "Tenant scoping",
    description:
      "Events and attempt histories are visible only within your own tenant.",
    Icon: TenantScopingBuildingIcon,
  },
  {
    title: "Data minimisation",
    description:
      "Payload fields are reviewed for data class, purpose and rights before release.",
    Icon: DataMinimisationScrollIcon,
  },
] as const;

const ESCALATION_CARDS = [
  {
    title: "Manage webhooks: not yet available",
    description:
      "Needs an entitlement, admin roles and a verified release route.",
    Icon: ManageWebhooksBadgeIcon,
  },
  {
    title: "Support",
    description:
      "[VERIFIED SUPPORT ROUTE]. Never include tokens, payloads or URLs in a support request. No response time is promised.",
    Icon: SupportHeadsetIcon,
  },
] as const;

/** Section 10 & 11 — SAFETY & OPERATIONS + HELP & ESCALATION */
export default function WebhooksSafetyAndEscalation() {
  return (
    <section
      id="safety-and-escalation"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={`${CONTAINER} space-y-12 lg:space-y-14`}>
        <div>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-[540px]">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Safety &amp; operations
              </p>

              <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[42px]">
                Protections on both ends of
                <br />
                the wire
              </h2>
            </div>

            <p className="max-w-[440px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Drawn from the OWASP Webhook Security guidance. These are design
              requirements, not certified behavior.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
            {PROTECTION_CARDS.map(({ title, description, Icon }) => (
              <article
                key={title}
                className="flex flex-col rounded-[16px] border border-[#E3ECEC] bg-white p-5 shadow-[0_3px_14px_rgba(7,40,44,0.03)]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#E8F5F4]">
                    <Icon />
                  </span>
                  <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                    {title}
                  </h3>
                </div>

                <p className="mt-3 text-[12px] leading-[18px] text-[#51696B]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-[#062428] p-6 text-white shadow-[0_16px_44px_rgba(6,36,40,0.14)] sm:p-10 lg:rounded-[32px] lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,550fr)_minmax(0,480fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Help &amp; escalation
              </p>

              <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                Planning a webhook
                <br />
                integration?
              </h2>

              <p className="mt-4 max-w-[500px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
                Start with the API overview for authorization and scopes.
                Webhook settings will open for authorized admins once the
                service is released and verified.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/api-overview"
                  className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#00C8B8] px-6 text-[14px] font-bold leading-[20px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  <span>Read the API overview</span>
                  <ArrowRightIcon />
                </Link>

                <Link
                  href="#setup-requirements"
                  className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/25 bg-white/[0.04] px-6 text-[14px] font-bold leading-[20px] text-white transition-colors hover:bg-white/10"
                >
                  <span>View setup requirements</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {ESCALATION_CARDS.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 rounded-[16px] border border-white/15 bg-[#0B3237] px-6 py-5"
                >
                  <Icon />
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-bold leading-[20px] text-white">
                      {title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[18px] text-[#9EB7B9]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
