import React from "react";

const QUESTION_BULLETS = [
  {
    id: "checked",
    text: "Comparability checked before any chart.",
    href: "#",
  },
  {
    id: "flagged",
    text: "Incompatible cohorts flagged, not forced.",
    href: "#",
  },
  {
    id: "method",
    text: "The method travels with the finding.",
    href: "#",
  },
] as const;

const COMPARABILITY_CONDITIONS = [
  {
    id: "cohort",
    title: "Cohort",
    description: "The same entities or set on both sides.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="17 2 21 6 17 10" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <polyline points="7 22 3 18 7 14" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    id: "denominator",
    title: "Denominator",
    description: "The base each figure is a share of.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "collection-window",
    title: "Collection window",
    description: "Comparable periods, aligned.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    ),
  },
  {
    id: "rights",
    title: "Rights",
    description: "Both sides rights-cleared for the use.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    ),
  },
  {
    id: "known-limitations",
    title: "Known limitations",
    description: "Caveats visible, not buried.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <polyline points="14 3 14 8 19 8" />
        <line x1="9" y1="13" x2="15" y2="13" />
        <line x1="9" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    id: "confidence",
    title: "Confidence",
    description: "Uncertainty carried through, not dropped.",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] shrink-0 text-[#355551]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 18a8 8 0 0 1 16 0" />
        <line x1="12" y1="18" x2="16.5" y2="11.5" />
      </svg>
    ),
  },
] as const;

const PRINCIPLE_BULLETS = [
  {
    id: "inspectable",
    text: "Components stay inspectable behind any summary.",
    href: "#",
  },
  {
    id: "confidence-gaps",
    text: "Confidence and gaps shown, not smoothed away.",
    href: "#",
  },
  {
    id: "number-method",
    text: "A number never replaces its method.",
    href: "#",
  },
] as const;

const ANALYST_QUESTIONS = [
  {
    id: "what-can-i-compare",
    title: "What can I compare?",
    description: "Across territories, brands and time — credibly.",
    imageSrc: "/images/market/4.png",
    imageAlt: "What can I compare?",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="17 2 21 6 17 10" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <polyline points="7 22 3 18 7 14" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </svg>
    ),
  },
  {
    id: "can-i-explain-movement",
    title: "Can I explain movement?",
    description: "Without inventing a cause for it.",
    imageSrc: "/images/market/5.png",
    imageAlt: "Can I explain movement?",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: "is-the-category-shifting",
    title: "Is the category shifting?",
    description: "Demand direction, without fake volumes.",
    imageSrc: "/images/market/6.png",
    imageAlt: "Is the category shifting?",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    id: "can-this-brief-be-trusted",
    title: "Can this brief be trusted?",
    description: "Traceable, with status and ownership.",
    imageSrc: "/images/market/7.png",
    imageAlt: "Can this brief be trusted?",
    href: "#",
    icon: (
      <svg
        className="h-[15px] w-[15px] text-[#009c82]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
] as const;

function CheckBadgeIcon() {
  return (
    <svg
      className="h-[15px] w-[15px] shrink-0 text-[#00b597]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <polyline points="8.5 12.5 11 15 15.8 9.8" />
    </svg>
  );
}

export default function MarketContextSections() {
  return (
    <div>
      <section className="w-full bg-[#ffffff] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <a
              href="#"
              className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
            >
              / The analyst&apos;s question
            </a>

            <h2 className="mt-3 text-[34px] sm:text-[40px] md:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-[#072b29]">
              What can I compare — credibly?
            </h2>

            <p className="mt-4 text-[13.5px] sm:text-[14px] font-normal leading-[1.6] text-[#627370]">
              The hardest part of market analysis isn&apos;t finding numbers;
              it&apos;s knowing which two can honestly sit side by side.
              ZoiQuest is designed to make that judgment explicit, before a
              comparison is ever drawn.
            </p>

            <ul className="mt-6 space-y-2.5">
              {QUESTION_BULLETS.map((bullet) => (
                <li key={bullet.id}>
                  <a
                    href={bullet.href}
                    className="inline-flex items-center gap-2.5 text-[12px] sm:text-[12.5px] font-normal leading-[1.45] text-[#657673]"
                  >
                    <CheckBadgeIcon />
                    <span>{bullet.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="w-full max-w-[540px] overflow-hidden rounded-[12px] bg-[#e9e3d8]">
              <img
                src="/images/market/2.png"
                alt="What can I compare — credibly?"
                className="aspect-[16/10.5] h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f4f8f7] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1140px]">
          <a
            href="#"
            className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
          >
            / Comparability
          </a>

          <h2 className="mt-2.5 text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#072b29]">
            Five conditions, all of them compatible
          </h2>

          <p className="mt-3 max-w-[560px] text-[13.5px] sm:text-[14px] font-normal leading-[1.55] text-[#637471]">
            A comparison is only credible when each of these lines up. If one
            doesn&apos;t, the view says &ldquo;not comparable&rdquo; rather than
            drawing a misleading line.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4.5">
            {COMPARABILITY_CONDITIONS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="flex flex-col justify-center rounded-[10px] border border-[#dce7e4] bg-[#ffffff] px-5 py-4.5 text-left"
              >
                <div className="flex items-center gap-2">
                  {item.icon}
                  <h3 className="text-[13px] font-bold leading-[1.3] text-[#092d2b]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 pl-[23px] text-[11.5px] font-normal leading-[1.45] text-[#6d7e7b]">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#ffffff] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="w-full max-w-[540px] overflow-hidden rounded-[12px] bg-[#1e2724]">
              <img
                src="/images/market/3.png"
                alt="No composite score should disguise uncertainty"
                className="aspect-[16/10.5] h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <a
              href="#"
              className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
            >
              / The analyst&apos;s principle
            </a>

            <h2 className="mt-3 text-[34px] sm:text-[40px] md:text-[44px] font-bold leading-[1.1] tracking-[-0.025em] text-[#072b29]">
              No composite score should disguise uncertainty
            </h2>

            <p className="mt-4 text-[13.5px] sm:text-[14px] font-normal leading-[1.6] text-[#627370]">
              A single blended &ldquo;market score&rdquo; feels tidy and hides
              everything that matters — the cohort, the gaps, the confidence.
              ZoiQuest is designed to keep the components visible so you can
              defend, not just present.
            </p>

            <ul className="mt-6 space-y-2.5">
              {PRINCIPLE_BULLETS.map((bullet) => (
                <li key={bullet.id}>
                  <a
                    href={bullet.href}
                    className="inline-flex items-center gap-2.5 text-[12px] sm:text-[12.5px] font-normal leading-[1.45] text-[#657673]"
                  >
                    <CheckBadgeIcon />
                    <span>{bullet.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f4f8f7] px-6 py-16 sm:px-10 md:px-14 lg:px-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1140px]">
          <a
            href="#"
            className="inline-block text-[11px] font-medium leading-[1.4] text-[#009c82]"
          >
            / What it helps you answer
          </a>

          <h2 className="mt-2.5 text-[30px] sm:text-[36px] md:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#072b29]">
            The questions analysts are asked
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {ANALYST_QUESTIONS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                className="flex flex-col overflow-hidden rounded-[12px] border border-[#e3ece9] bg-[#ffffff] text-left"
              >
                <div className="relative w-full overflow-hidden bg-[#dce6e3]">
                  <img
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    className="aspect-[16/10] h-auto w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 flex h-[28px] w-[28px] items-center justify-center rounded-[7px] bg-[#ffffff] shadow-xs">
                    {card.icon}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="text-[13.5px] font-bold leading-[1.35] text-[#092d2b]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[11.5px] font-normal leading-[1.45] text-[#6d7e7b]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
