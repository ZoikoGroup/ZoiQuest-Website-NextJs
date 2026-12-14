import React from "react";

const iconProps = {
  className: "h-[18px] w-[18px] shrink-0 text-[#00bfa0]",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const HERO_FEATURES = [
  {
    id: "two-products",
    title: "Two products",
    subtitle: "Distinct entitlements and data rights.",
    href: "#",
    icon: (
      <svg {...iconProps}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    ),
  },
  {
    id: "nothing-by-default",
    title: "Nothing by default",
    subtitle: "No automatic data or grant sharing.",
    href: "#",
    icon: (
      <svg {...iconProps}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <rect x="9.5" y="10.5" width="5" height="4" rx="0.8" />
        <path d="M10.8 10.5V9a1.2 1.2 0 0 1 2.4 0v1.5" />
      </svg>
    ),
  },
  {
    id: "granted-reviewed",
    title: "Granted & reviewed",
    subtitle: "Consent and approval at each step.",
    href: "#",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="10" />
        <polyline points="8.5 12.5 11 15 16 9.5" />
      </svg>
    ),
  },
  {
    id: "reversible",
    title: "Reversible",
    subtitle: "Grants can be revoked.",
    href: "#",
    icon: (
      <svg {...iconProps}>
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
];

export default function MarketContextHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-screen w-full flex-col justify-between bg-[#eef5f4] px-6 py-14 sm:px-10 md:px-14 lg:px-20 lg:py-16"
    >
      <div className="mx-auto flex w-full max-w-[1140px] flex-1 items-center">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Text column */}
          <div className="lg:col-span-7">
            <a
              href="#"
              className="inline-block text-[11px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-[#00bfa0] transition-colors hover:text-[#009b82]"
            >
              MARKET ANALYSTS · COMPETITIVE &amp; MARKET CONTEXT
            </a>

            <h1
              id="hero-heading"
              className="mt-4 max-w-[560px] text-[44px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0a3a38] sm:text-[54px] lg:text-[64px]"
            >
              See the market context behind every change.
            </h1>

            <p className="mt-5 max-w-[540px] text-[16px] font-normal leading-[1.6] text-[#1f3f3c] sm:text-[17px]">
              Understand competitive and market signals with the cohort,
              denominator, window and rights in view — so you compare only what
              can credibly be compared.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#"
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#00c2a8] px-7 text-[14px] font-medium text-[#052925] transition-colors hover:bg-[#00ad95] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009b82] focus-visible:ring-offset-2"
              >
                <span>Explore the platform</span>
                <svg
                  className="h-[14px] w-[14px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>

              <a
                href="#"
                className="inline-flex h-[50px] items-center justify-center rounded-full border border-[#3b5a57] bg-transparent px-7 text-[14px] font-medium text-[#0a3a38] transition-colors hover:bg-[#0a3a38]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009b82] focus-visible:ring-offset-2"
              >
                Review methodology
              </a>
            </div>
          </div>

          {/* Image column */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <a
              href="#"
              className="group relative block w-full max-w-[460px] overflow-hidden rounded-[12px] bg-[#dbe8e5] shadow-[0_20px_40px_-12px_rgba(14,44,40,0.28)]"
            >
              <img
                src="/images/market/1.png"
                alt="Laptop displaying market performance chart"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Feature row */}
      <div className="mx-auto mt-12 w-full max-w-[1140px]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {HERO_FEATURES.map((feature) => (
            <a
              key={feature.id}
              href={feature.href}
              className="group flex items-start gap-3 rounded-md text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009b82]"
            >
              <span className="mt-[1px]">{feature.icon}</span>
              <div>
                <div className="text-[12.5px] font-bold leading-[1.35] text-[#0a3a38] transition-colors group-hover:text-[#008872]">
                  {feature.title}
                </div>
                <div className="mt-0.5 text-[11.5px] font-normal leading-[1.45] text-[#6d7f7c]">
                  {feature.subtitle}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
