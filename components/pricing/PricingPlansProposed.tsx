import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function SearchLensIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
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

function SparklesOverviewIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 9.3 6.2l3.95 1.3-3.95 1.3L8 12.75 6.7 8.8 2.75 7.5 6.7 6.2 8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IndividualUserIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
    >
      <circle
        cx="8"
        cy="5.25"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M3.5 13.25c0-2.15 2-3.5 4.5-3.5s4.5 1.35 4.5 3.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TeamUsersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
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

function RadarAlertsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="8" cy="8" r="1" fill="currentColor" />
    </svg>
  );
}

function TrendInsightIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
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

function WorkspacesGridIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.5"
        y="3"
        width="4.5"
        height="4.5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="9"
        y="3"
        width="4.5"
        height="4.5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <rect
        x="2.5"
        y="9"
        width="11"
        height="4"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function GovernanceShieldIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25 12.75 4.4v3.6c0 2.95-2 4.95-4.75 6-2.75-1.05-4.75-3.05-4.75-6V4.4L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ApiCodeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#0E7A72]"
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

function ContractDocIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4.25 2.25h5.25l2.25 2.25v9.25H4.25V2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 8h3M6.5 10.5h2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SecurityReviewIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M8 2.25 12.75 4.4v3.6c0 2.95-2 4.95-4.75 6-2.75-1.05-4.75-3.05-4.75-6V4.4L8 2.25Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AgentWorkflowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#00C8B8]"
    >
      <circle
        cx="4.5"
        cy="4.5"
        r="2"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle
        cx="11.5"
        cy="11.5"
        r="2"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M6.5 4.5h2.25a2.75 2.75 0 0 1 2.75 2.75V9.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

const PLAN_CARDS = [
  {
    name: "Discover",
    badge: "Proposed",
    description: "Foundational search exploration and context-driven research.",
    priceLabel: "Price",
    priceValue: "Confirmed on inquiry",
    image: "/images/pricing/1.png",
    imageAlt: "Researchers reviewing search visibility data on a laptop",
    variant: "light" as const,
    ctaLabel: "Ask about this plan",
    ctaHref: "#ask-about-pricing",
    features: [
      { text: "Search visibility research", Icon: SearchLensIcon },
      { text: "AI answer presence overview", Icon: SparklesOverviewIcon },
      { text: "Individual workspace", Icon: IndividualUserIcon },
    ],
  },
  {
    name: "Growth",
    badge: "Proposed",
    description:
      "Expanded collaboration and monitored workflows for growing teams.",
    priceLabel: "Price",
    priceValue: "Confirmed on inquiry",
    image: "/images/pricing/2.png",
    imageAlt:
      "Team collaborating around a table with growth analytics on screen",
    variant: "light" as const,
    ctaLabel: "Ask about this plan",
    ctaHref: "#ask-about-pricing",
    features: [
      { text: "Shared team workspaces", Icon: TeamUsersIcon },
      { text: "Monitoring and alerts", Icon: RadarAlertsIcon },
      { text: "Market demand insight", Icon: TrendInsightIcon },
    ],
  },
  {
    name: "Scale",
    badge: "Proposed",
    description: "Cross-team intelligence with governance controls.",
    priceLabel: "Price",
    priceValue: "Confirmed on inquiry",
    image: "/images/pricing/3.png",
    imageAlt:
      "Cross-functional team reviewing multi-workspace metrics on a laptop",
    variant: "highlighted" as const,
    ctaLabel: "Ask about this plan",
    ctaHref: "#ask-about-pricing",
    features: [
      { text: "Multi-brand workspaces", Icon: WorkspacesGridIcon },
      { text: "Governance and roles", Icon: GovernanceShieldIcon },
      { text: "API access (subject to release)", Icon: ApiCodeIcon },
    ],
  },
  {
    name: "Enterprise",
    badge: "Proposed",
    description:
      "Governed procurement discussion and scoped commercial review.",
    priceLabel: "Price",
    priceValue: "Negotiated terms",
    image: "/images/pricing/4.png",
    imageAlt:
      "Enterprise stakeholders reviewing commercial terms with a laptop",
    variant: "dark" as const,
    ctaLabel: "Talk to us",
    ctaHref: "#ask-about-pricing",
    features: [
      { text: "Custom agreement review", Icon: ContractDocIcon },
      {
        text: "Security and procurement review",
        Icon: SecurityReviewIcon,
      },
      {
        text: "Agent workflows (subject to release)",
        Icon: AgentWorkflowIcon,
      },
    ],
  },
] as const;

/** Section 02 — PLANS PROPOSED (Four ways ZoiQuest may be packaged) */
export default function PricingPlansProposed() {
  return (
    <section
      id="compare-plans"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
            / Plans · proposed
          </p>
          <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[36px] lg:text-[38px]">
            Four ways ZoiQuest may be packaged
          </h2>
          <p className="mt-3.5 text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            These plans are design models, not purchasable products. Final
            features, limits and prices depend on a signed price book for your
            market.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {PLAN_CARDS.map(
            ({
              name,
              badge,
              description,
              priceLabel,
              priceValue,
              image,
              imageAlt,
              variant,
              ctaLabel,
              ctaHref,
              features,
            }) => {
              const isDark = variant === "dark";
              const isHighlighted = variant === "highlighted";

              return (
                <article
                  key={name}
                  className={`flex flex-col overflow-hidden rounded-[20px] ${
                    isDark
                      ? "bg-[#062428] text-white shadow-[0_14px_36px_rgba(6,36,40,0.18)]"
                      : isHighlighted
                        ? "border border-[#0E7A72] bg-white text-[#07282C] shadow-[0_8px_28px_rgba(14,122,114,0.08)]"
                        : "border border-[#E3ECEC] bg-white text-[#07282C] shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A3D44]">
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-[17px] font-bold leading-[22px] ${
                            isDark ? "text-white" : "text-[#07282C]"
                          }`}
                        >
                          {name}
                        </h3>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold leading-[15px] ${
                            isDark
                              ? "bg-white/10 text-[#C9DADB]"
                              : "bg-[#F1F5F5] text-[#6B8284]"
                          }`}
                        >
                          {badge}
                        </span>
                      </div>

                      <p
                        className={`mt-2 min-h-[38px] text-[12px] leading-[18px] ${
                          isDark ? "text-[#9EB7B9]" : "text-[#51696B]"
                        }`}
                      >
                        {description}
                      </p>

                      <div
                        className={`mt-4 border-y py-3.5 ${
                          isDark ? "border-white/10" : "border-[#EDF3F3]"
                        }`}
                      >
                        <p
                          className={`text-[11px] font-medium leading-[15px] ${
                            isDark ? "text-[#8FA9AC]" : "text-[#7D9294]"
                          }`}
                        >
                          {priceLabel}
                        </p>
                        <p
                          className={`mt-0.5 text-[14px] font-bold leading-[20px] ${
                            isDark ? "text-white" : "text-[#07282C]"
                          }`}
                        >
                          {priceValue}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-[12px] leading-[17px]">
                        {features.map(({ text, Icon }) => (
                          <li key={text} className="flex items-start gap-2">
                            <Icon />
                            <span
                              className={
                                isDark ? "text-[#C9DADB]" : "text-[#51696B]"
                              }
                            >
                              {text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <Link
                        href={ctaHref}
                        className={`flex h-10 w-full items-center justify-center rounded-full px-4 text-[12.5px] font-bold leading-[18px] transition-colors ${
                          isDark
                            ? "bg-[#00C8B8] text-[#07282C] hover:bg-[#19DAC9]"
                            : isHighlighted
                              ? "bg-[#0E7A72] text-white hover:bg-[#0B665F]"
                              : "border border-[#D8E5E5] bg-white text-[#07282C] hover:bg-[#F5F9F9]"
                        }`}
                      >
                        {ctaLabel}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
