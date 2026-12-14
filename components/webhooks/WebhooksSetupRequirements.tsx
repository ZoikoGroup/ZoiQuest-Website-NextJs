import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

type SubscriptionStateTone = "draft" | "active" | "paused" | "revoked";

interface SubscriptionStateItem {
  label: string;
  tone: SubscriptionStateTone;
}

function AdminRoleUserIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="6.25"
        cy="5.5"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.5 13c0-2 1.75-3.35 3.75-3.35S10 11 10 13"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M11.25 6.75h2.5M12.5 5.5v2.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EndpointOwnershipBadgeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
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

function HttpsLockIcon() {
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

function ExplicitEventChoiceIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#0E7A72]"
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

const REQUIREMENT_CARDS = [
  {
    title: "Admin role",
    description: "An authorized tenant role and an entitlement",
    Icon: AdminRoleUserIcon,
  },
  {
    title: "Endpoint ownership",
    description: "Verified before any event is sent",
    Icon: EndpointOwnershipBadgeIcon,
  },
  {
    title: "HTTPS only",
    description: "Host and IP checked on the server to block request forgery",
    Icon: HttpsLockIcon,
  },
  {
    title: "Explicit event choice",
    description: "Nothing is subscribed by default",
    Icon: ExplicitEventChoiceIcon,
  },
] as const;

const SUBSCRIPTION_STATES: readonly SubscriptionStateItem[] = [
  { label: "Draft", tone: "draft" },
  { label: "Active", tone: "active" },
  { label: "Paused", tone: "paused" },
  { label: "Revoked", tone: "revoked" },
] as const;

const STATE_TONE_CLASSES: Record<SubscriptionStateTone, string> = {
  draft: "border-[#E3ECEC] bg-[#F8FBFB] text-[#6B8284]",
  active: "border-[#B8E6E1] bg-[#E8F8F6] text-[#0E7A72]",
  paused: "border-[#F3DFAD] bg-[#FDF6E4] text-[#A46B00]",
  revoked: "border-[#F3C8C2] bg-[#FDECE9] text-[#B5473A]",
};

/** Section 07 — SETUP REQUIREMENTS (What a subscription would require) */
export default function WebhooksSetupRequirements() {
  return (
    <section
      id="setup-requirements"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,520fr)_minmax(0,580fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Setup requirements
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              What a subscription would
              <br />
              require
            </h2>

            <p className="mt-3.5 max-w-[495px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              An authorized administrator would subscribe a verified endpoint to
              specific event types. A settings link appears only once a real,
              access-checked console exists.
            </p>

            <div className="mt-6 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
              {REQUIREMENT_CARDS.map(({ title, description, Icon }) => (
                <article
                  key={title}
                  className="flex flex-col rounded-[14px] border border-[#E3ECEC] bg-white p-4 shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
                >
                  <div className="flex items-start gap-2.5">
                    <Icon />
                    <h3 className="text-[13.5px] font-bold leading-[18px] text-[#07282C]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-1.5 pl-6 text-[11.5px] leading-[17px] text-[#6B8284]">
                    {description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11.5px] leading-[16px]">
              <span className="font-medium text-[#6B8284]">
                Subscription states:
              </span>
              {SUBSCRIPTION_STATES.map(({ label, tone }) => (
                <span
                  key={label}
                  className={`inline-flex items-center rounded-[6px] border px-2.5 py-0.5 text-[10.5px] font-semibold ${STATE_TONE_CLASSES[tone]}`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative aspect-[580/510] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/webhooks/10.png"
              alt="Engineers reviewing webhook endpoint configuration code across a monitor and laptop"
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
