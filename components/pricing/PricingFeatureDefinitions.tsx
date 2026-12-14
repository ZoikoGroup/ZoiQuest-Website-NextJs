import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function SearchVisibilityIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="7.25"
        cy="7.25"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m10.75 10.75 3 3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AiAnswerIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 9.25 6.2l3.95 1.3-3.95 1.3L8 12.75 6.75 8.8 2.8 7.5 6.75 6.2 8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MarketDemandIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m2.25 11.5 3.5-3.5 2.5 2.5 5.5-5.5m0 0h-3m3 0v3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CollaborationIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="6.25"
        cy="5.5"
        r="2.1"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.5 13c0-2 1.7-3.35 3.75-3.35S10 11 10 13"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M10.5 5.75a1.9 1.9 0 0 1 0 3.3M11.5 13c0-1.5-1.05-2.6-2.3-3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GovernanceIcon() {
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

function ApiAgentsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m5.5 5.5-2.5 2.5 2.5 2.5m5-5 2.5 2.5-2.5 2.5M9 3.75l-2 8.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const FEATURE_DEFINITIONS = [
  {
    title: "Search visibility",
    description: "How your brand shows up in search results, by market.",
    Icon: SearchVisibilityIcon,
  },
  {
    title: "AI answer presence",
    description: "Where AI answers mention you, with their sources.",
    Icon: AiAnswerIcon,
  },
  {
    title: "Market demand",
    description: "Signals of what people search for, and how that changes.",
    Icon: MarketDemandIcon,
  },
  {
    title: "Collaboration",
    description: "Shared workspaces. Seat counts aren't set yet.",
    Icon: CollaborationIcon,
  },
  {
    title: "Governance",
    description: "Roles, approvals and audit records.",
    Icon: GovernanceIcon,
  },
  {
    title: "API & agents",
    description: "Programmatic and agent access, once it's released.",
    Icon: ApiAgentsIcon,
  },
] as const;

/** Section 05 — WHAT EACH FEATURE MEANS (One definition, used on every plan) */
export default function PricingFeatureDefinitions() {
  return (
    <section
      id="feature-definitions"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,455fr)_minmax(0,675fr)] lg:gap-12">
          <div className="relative aspect-[455/540] w-full overflow-hidden rounded-[22px] bg-[#0A3D44] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/pricing/6.png"
              alt="Team leads reviewing analytics reports and performance charts in a conference room"
              fill
              sizes="(min-width: 1024px) 39vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / What each feature means
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              One definition, used on every
              <br />
              plan
            </h2>

            <p className="mt-3.5 max-w-[560px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              The same feature always means the same thing, whichever plan
              you&apos;re looking at.
            </p>

            <div className="mt-7 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {FEATURE_DEFINITIONS.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="rounded-[14px] border border-[#E3ECEC] bg-white p-5 shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon />
                    <h3 className="text-[14px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
