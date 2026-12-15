import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function UnderstandEventsBellIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25a3.75 3.75 0 0 0-3.75 3.75v2.65l-1.1 1.65a.5.5 0 0 0 .42.78h8.86a.5.5 0 0 0 .42-.78l-1.1-1.65V6A3.75 3.75 0 0 0 8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.65 11.08a1.5 1.5 0 0 0 2.7 0"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SecureReceiverShieldIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 12.75 4.4v3.6c0 2.95-2 4.95-4.75 6-2.75-1.05-4.75-3.05-4.75-6V4.4L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="m6.35 8.1 1.15 1.15 2.25-2.3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RetriesReplayClockIcon() {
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

function TroubleshootLifebuoyIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="2.35" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="m3.95 3.95 2.4 2.4m3.3 3.3 2.4 2.4m0-8.1-2.4 2.4m-3.3 3.3-2.4 2.4"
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
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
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

const QUICK_START_CARDS = [
  {
    title: "Understand events",
    description: "What an event is, and how its envelope is shaped.",
    href: "#event-envelope",
    image: "/images/webhooks/1.png",
    imageAlt:
      "Speaker presenting webhook event architecture to engineers in a seminar room",
    Icon: UnderstandEventsBellIcon,
  },
  {
    title: "Secure your receiver",
    description:
      "Verify signatures and timestamps, and reject replayed deliveries.",
    href: "#delivery-verification",
    image: "/images/webhooks/2.png",
    imageAlt:
      "Security engineers inspecting endpoint signature verification and monitoring screens",
    Icon: SecureReceiverShieldIcon,
  },
  {
    title: "Retries & replay",
    description: "What happens when delivery fails, and how a replay works.",
    href: "#retries-replay",
    image: "/images/webhooks/3.png",
    imageAlt:
      "Engineer explaining event delivery retries and replay workflows during a briefing",
    Icon: RetriesReplayClockIcon,
  },
  {
    title: "Troubleshoot",
    description: "Retryable vs final errors, with safe diagnostics.",
    href: "#troubleshooting",
    image: "/images/webhooks/4.png",
    imageAlt:
      "Developer diagnosing webhook delivery errors on a laptop while speaking on the phone",
    Icon: TroubleshootLifebuoyIcon,
  },
] as const;

/** Section 02 — QUICK START (Find out what happened without polling) */
export default function WebhooksQuickStart() {
  return (
    <section
      id="quick-start"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Quick start
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Find out what happened
              <br />
              without polling
            </h2>
          </div>

          <p className="max-w-[440px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Webhooks push an event to your endpoint when something changes.
            Start with whichever question matters most to you.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {QUICK_START_CARDS.map(
            ({ title, description, href, image, imageAlt, Icon }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(7,40,44,0.08)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <Icon />
                      <h3 className="text-[15px] font-bold leading-[20px] text-[#07282C]">
                        {title}
                      </h3>
                    </div>

                    <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
                      {description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-bold leading-[18px] text-[#0E7A72]">
                    <span>Read</span>
                    <ArrowRightIcon />
                  </div>
                </div>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
