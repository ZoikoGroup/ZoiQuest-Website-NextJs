import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function LockAccountIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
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

function ActivationClockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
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

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-white transition-transform duration-200 group-hover:translate-x-0.5"
    >
      <path
        d="M3.25 8h9.5m0 0L9 4.25M12.75 8 9 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CUSTOMER_NOTES = [
  {
    title: "No account data on public pages",
    description: "No tenant IDs or contract prices, ever.",
    Icon: LockAccountIcon,
  },
  {
    title: "No instant-activation promise",
    description: "Changes follow your agreement.",
    Icon: ActivationClockIcon,
  },
] as const;

/** Section 09 — ALREADY A CUSTOMER (Your plan lives in your account, not here) */
export default function PricingAlreadyCustomer() {
  return (
    <section
      id="already-a-customer"
      className="w-full bg-[#F4F8F8] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,515fr)_minmax(0,585fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Already a customer?
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Your plan lives in your
              <br />
              account, not here
            </h2>

            <p className="mt-4 max-w-[490px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              This public page never shows your contract, discounts or usage.
              Upgrades, any proration and activation timing are explained only
              in your signed-in billing area.
            </p>

            <div className="mt-6 space-y-4">
              {CUSTOMER_NOTES.map(({ title, description, Icon }) => (
                <div key={title} className="flex items-start gap-3">
                  <Icon />
                  <div>
                    <h3 className="text-[13.5px] font-bold leading-[18px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-[12px] leading-[17px] text-[#6B8284]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/account"
                className="group inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#094A50] px-6 text-[13.5px] font-bold leading-[20px] text-white transition-colors hover:bg-[#07353C]"
              >
                <span>Sign in to your account</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div className="relative aspect-[585/380] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/pricing/11.png"
              alt="Account holder reviewing contract summaries and analytics reports at a desk"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
