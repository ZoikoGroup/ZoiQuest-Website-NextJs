import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

type BadgeTone = "review" | "unpublished";

interface PolicyRow {
  label: string;
  badge: string;
  tone: BadgeTone;
  Icon: () => React.JSX.Element;
}

function TermsDocIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4.25 2.25h5.25l2.25 2.25v9.25H4.25V2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 7.75h3M6.5 10.25h2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function OrderBillingIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.75"
        y="3"
        width="10.5"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M6 6.25h4M6 8.75h4M6 11.25h2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CancellationRenewalIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

function PrivacyShieldUserIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="6.5"
        cy="5.5"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.5 13c0-2 1.8-3.35 4-3.35"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="m11.25 8.5 2.5 1.15v1.9c0 1.45-1.05 2.45-2.5 2.95-1.45-.5-2.5-1.5-2.5-2.95v-1.9l2.5-1.15Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const POLICY_ROWS: readonly PolicyRow[] = [
  {
    label: "Terms of service",
    badge: "48.35.102.56 · in review",
    tone: "review",
    Icon: TermsDocIcon,
  },
  {
    label: "Order & billing terms",
    badge: "Not published",
    tone: "unpublished",
    Icon: OrderBillingIcon,
  },
  {
    label: "Cancellation & renewal",
    badge: "Not published",
    tone: "unpublished",
    Icon: CancellationRenewalIcon,
  },
  {
    label: "Privacy policy",
    badge: "48.35.102.56 · in review",
    tone: "review",
    Icon: PrivacyShieldUserIcon,
  },
] as const;

/** Section 12 — TERMS & POLICIES (The terms behind any offer) */
export default function PricingTermsAndPolicies() {
  return (
    <section
      id="terms-and-policies"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,510fr)_minmax(0,580fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Terms &amp; policies
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              The terms behind any offer
            </h2>

            <p className="mt-4 max-w-[490px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Each document will carry a version and an effective date for its
              market. If one is missing, purchasing stays switched off.
            </p>

            <div className="mt-6 flex w-full max-w-[490px] flex-col gap-3">
              {POLICY_ROWS.map(({ label, badge, tone, Icon }) => {
                const isReview = tone === "review";

                return (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-3 rounded-[12px] border border-[#E3ECEC] bg-white px-4 py-3 shadow-[0_2px_8px_rgba(7,40,44,0.03)]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Icon />
                      <span className="truncate text-[13px] font-bold leading-[18px] text-[#07282C]">
                        {label}
                      </span>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[10.5px] font-semibold leading-[14px] ${
                        isReview
                          ? "bg-[#FDF3D7] text-[#9A6700]"
                          : "bg-[#F1F5F5] text-[#6B8284]"
                      }`}
                    >
                      {badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative aspect-[580/415] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/pricing/15.png"
              alt="Team member reviewing policy and offer terms beside a laptop"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
