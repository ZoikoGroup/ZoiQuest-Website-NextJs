import { CONTAINER } from "@/components/rank-tracking/ui";

function NumericPricesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.25 2.25h7.5v11.5L10 12.5 8 13.75 6 12.5l-1.75 1.25V2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 6h3M6.5 8.5h2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FreeTrialsFlaskIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M6.25 2.25h3.5M6.75 2.25v4L3.5 12.25a1 1 0 0 0 .88 1.5h7.24a1 1 0 0 0 .88-1.5L9.25 6.25v-4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DiscountsBadgeIcon() {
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

function CheckoutLockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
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

function UptimePromisesIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.75 8a5.25 5.25 0 1 0 1.4-3.55"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M2.75 2.5v2.25H5M8 5.25V8l2 1.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const HONEST_ITEMS = [
  {
    title: "Numeric prices",
    description: "Waiting on a signed, market-specific price book.",
    Icon: NumericPricesIcon,
  },
  {
    title: "Free trials",
    description: "No trial or free plan is approved.",
    Icon: FreeTrialsFlaskIcon,
  },
  {
    title: "Discounts",
    description: "No promotional or annual savings claims.",
    Icon: DiscountsBadgeIcon,
  },
  {
    title: "Checkout",
    description: "No payment form until a real service exists.",
    Icon: CheckoutLockIcon,
  },
  {
    title: "Uptime promises",
    description: "No service-level agreement is offered here.",
    Icon: UptimePromisesIcon,
  },
] as const;

/** Section 07 — HONEST BY DESIGN (What you won't find on this page yet, and why) */
export default function PricingHonestByDesign() {
  return (
    <section
      id="honest-by-design"
      className="w-full bg-[#062428] py-16 sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[560px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / Honest by design
            </p>
            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[44px]">
              What you won&apos;t find on this
              <br />
              page yet, and why
            </h2>
          </div>

          <p className="max-w-[460px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
            Each of these needs a signed price book, legal terms and a working
            system before it appears. A guess here could cost you money later.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
          {HONEST_ITEMS.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="flex flex-col rounded-[16px] border border-white/10 bg-[#0A2E33] p-5 text-white"
            >
              <Icon />

              <h3 className="mt-4 text-[15px] font-bold leading-[20px] text-white">
                {title}
              </h3>

              <p className="mt-2 text-[12.5px] leading-[19px] text-[#9EB7B9]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
