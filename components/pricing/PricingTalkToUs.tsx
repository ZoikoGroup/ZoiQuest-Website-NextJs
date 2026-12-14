import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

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

function DemoClockIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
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

function SalesMailIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <rect
        x="2.25"
        y="3.5"
        width="11.5"
        height="9"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m2.75 4.25 5.25 4 5.25-4"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const INQUIRY_CARDS = [
  {
    title: "Demo & quote requests: being verified",
    description:
      "No form is shown until the route, consent and confirmation all work.",
    Icon: DemoClockIcon,
  },
  {
    title: "Sales contact",
    description: "[VERIFIED SALES ROUTE]. No response time is guaranteed.",
    Icon: SalesMailIcon,
  },
] as const;

/** Section 11 — TALK TO US (Want to know what ZoiQuest would cost for you?) */
export default function PricingTalkToUs() {
  return (
    <section
      id="ask-about-pricing"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="rounded-[24px] bg-[#062428] p-6 text-white shadow-[0_16px_44px_rgba(6,36,40,0.14)] sm:p-10 lg:rounded-[32px] lg:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,550fr)_minmax(0,480fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
                / Talk to us
              </p>

              <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
                Want to know what ZoiQuest
                <br />
                would cost for you?
              </h2>

              <p className="mt-4 max-w-[500px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
                Pricing details are shared through an approved inquiry route.
                Once it&apos;s verified, you&apos;ll be able to request a demo
                or quote here, with a clear privacy notice and a real
                confirmation.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/platform"
                  className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#00C8B8] px-6 text-[14px] font-bold leading-[20px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
                >
                  <span>Explore the platform</span>
                  <ArrowRightIcon />
                </Link>

                <Link
                  href="#compare-capabilities"
                  className="inline-flex h-[48px] items-center justify-center rounded-full border border-white/25 bg-white/[0.04] px-6 text-[14px] font-bold leading-[20px] text-white transition-colors hover:bg-white/10"
                >
                  <span>Compare capabilities</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {INQUIRY_CARDS.map(({ title, description, Icon }) => (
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
