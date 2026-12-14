import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function DuplicatesCopyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <rect
        x="5.5"
        y="5.5"
        width="7.5"
        height="7.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M10.5 5.5V4.25A1.25 1.25 0 0 0 9.25 3H4.25A1.25 1.25 0 0 0 3 4.25v5a1.25 1.25 0 0 0 1.25 1.25H5.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function OutOfOrderArrowsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.75 4.25h2.4l5.7 7.5h2.4M10.85 4.25h2.4m0 0-1.6-1.6m1.6 1.6-1.6 1.6M2.75 11.75h2.4l1.35-1.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IdempotentCheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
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

const SEMANTICS_CARDS = [
  {
    title: "Duplicates can happen",
    description:
      "There's no exactly-once promise. The same event may arrive more than once.",
    image: "/images/webhooks/11.png",
    imageAlt:
      "Developer monitors displaying event stream code and duplicate delivery logs",
    Icon: DuplicatesCopyIcon,
  },
  {
    title: "Order isn't guaranteed",
    description: "Use timestamps and versions rather than arrival order.",
    image: "/images/webhooks/12.png",
    imageAlt:
      "Code editor and queue diagnostics on a display inside a dark operations room",
    Icon: OutOfOrderArrowsIcon,
  },
  {
    title: "Process each event once",
    description:
      "Store the event IDs you've handled, so a repeat changes nothing.",
    image: "/images/webhooks/13.png",
    imageAlt:
      "Engineer inspecting event deduplication metrics and system telemetry across multiple screens",
    Icon: IdempotentCheckIcon,
  },
] as const;

/** Section 08 — DELIVERY SEMANTICS (Build for duplicates and any order) */
export default function WebhooksDeliverySemantics() {
  return (
    <section
      id="delivery-semantics"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Delivery semantics
          </p>

          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
            Build for duplicates and any order
          </h2>

          <p className="mt-3 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Any network delivery can repeat or arrive out of order. Actual
            behavior will be documented only after it&apos;s been observed in
            tests.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
          {SEMANTICS_CARDS.map(
            ({ title, description, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="group relative aspect-[16/11] overflow-hidden rounded-[22px] bg-[#062428] text-white shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(6, 36, 40, 0.08) 0%, rgba(6, 36, 40, 0.72) 55%, rgba(6, 36, 40, 0.96) 100%)",
                  }}
                />

                <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
                  <span className="mb-3 inline-flex size-8 items-center justify-center rounded-[9px] border border-white/15 bg-white/10 backdrop-blur-[2px]">
                    <Icon />
                  </span>

                  <h3 className="text-[16px] font-bold leading-[22px] text-white">
                    {title}
                  </h3>

                  <p className="mt-1.5 text-[12px] leading-[18px] text-[#D3E2E3]">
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
