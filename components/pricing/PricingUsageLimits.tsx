import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function WhatsCountedIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 11.5a6.25 6.25 0 1 1 11 0"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="m8 8.25 2.5-2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8.25" r="1" fill="currentColor" />
    </svg>
  );
}

function IncludedAmountIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m8 2.25 5.25 3v5.5L8 13.75l-5.25-3v-5.5L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m2.75 5.25 5.25 3 5.25-3M8 8.25v5.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ResetWindowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function OverageReceiptIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M4.25 2.25h7.5v11.5L10 12.5 8 13.75 6 12.5l-1.75 1.25V2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.25 5.75h3.5M6.25 8.25h3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const USAGE_LIMIT_CARDS = [
  {
    title: "What's counted",
    description:
      "The unit being measured, such as queries, tracked items or seats.",
    status: "Not yet published",
    Icon: WhatsCountedIcon,
  },
  {
    title: "Included amount",
    description: "How much each plan includes in a period.",
    status: "Not yet published",
    Icon: IncludedAmountIcon,
  },
  {
    title: "Reset window",
    description: "When the included amount renews.",
    status: "Not yet published",
    Icon: ResetWindowIcon,
  },
  {
    title: "Overage",
    description: "What happens past the limit, and any price, shown in full.",
    status: "Not offered yet",
    Icon: OverageReceiptIcon,
  },
] as const;

/** Section 06 — USAGE & LIMITS (Limits stated clearly, never "unlimited") */
export default function PricingUsageLimits() {
  return (
    <section
      id="usage-limits"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,530fr)_minmax(0,518fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Usage &amp; limits
            </p>

            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Limits stated clearly, never
              <br />
              &ldquo;unlimited&rdquo;
            </h2>

            <p className="mt-4 max-w-[490px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              When usage terms are approved, each will show what&apos;s counted,
              how much is included and when it resets. Overage prices won&apos;t
              be hidden behind tooltips.
            </p>
          </div>

          <div className="relative aspect-[518/310] w-full overflow-hidden rounded-[20px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/pricing/7.png"
              alt="Team members reviewing usage metrics and report charts at a desk"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {USAGE_LIMIT_CARDS.map(({ title, description, status, Icon }) => (
            <article
              key={title}
              className="flex flex-col justify-between rounded-[16px] border border-[#E3ECEC] bg-white p-5 shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
            >
              <div>
                <span className="flex size-9 items-center justify-center rounded-[10px] bg-[#EAF5F4]">
                  <Icon />
                </span>

                <h3 className="mt-4 text-[15px] font-bold leading-[20px] text-[#07282C]">
                  {title}
                </h3>

                <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
                  {description}
                </p>
              </div>

              <p className="mt-5 text-[11.5px] font-bold leading-[16px] text-[#07282C]">
                {status}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
