import Image from "next/image";

interface IconProps {
  className?: string;
}

function DocIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z" />
      <path d="M14 3.5v5h5" />
      <path d="M9 13h6" />
      <path d="M9 16.5h4" />
    </svg>
  );
}

function GridIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="6" height="6" rx="1.2" />
      <rect x="14" y="4" width="6" height="6" rx="1.2" />
      <rect x="4" y="14" width="6" height="6" rx="1.2" />
      <rect x="14" y="14" width="6" height="6" rx="1.2" />
    </svg>
  );
}

function ForkIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="7" cy="6" r="2.2" />
      <circle cx="17" cy="6" r="2.2" />
      <circle cx="12" cy="18" r="2.2" />
      <path d="M7 8.2v2.3a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V8.2" />
      <path d="M12 13.5v2.3" />
    </svg>
  );
}

function GlobeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8" />
      <path d="M3.6 15h16.8" />
      <path d="M12 3a14.5 14.5 0 0 1 0 18" />
      <path d="M12 3a14.5 14.5 0 0 0 0 18" />
    </svg>
  );
}

function ClockIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function FrameDotIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 4H5a1 1 0 0 0-1 1v2" />
      <path d="M17 4h2a1 1 0 0 1 1 1v2" />
      <path d="M20 17v2a1 1 0 0 1-1 1h-2" />
      <path d="M7 20H5a1 1 0 0 1-1-1v-2" />
      <circle cx="12" cy="12" r="2.2" />
    </svg>
  );
}

function PromptIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8" />
      <path d="M8 13h5" />
    </svg>
  );
}

function SparklesIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7z" />
      <path d="m18 14 .9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
    </svg>
  );
}

function QuoteMarkIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 16.5h2.5a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2H6.5v4.5H10" />
      <path d="M14.5 16.5H17a2 2 0 0 0 2-2V9.5a2 2 0 0 0-2-2h-1.5v4.5H19" />
    </svg>
  );
}

function LockIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function ListIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="5.5" cy="7" r="1" fill="currentColor" stroke="none" />
      <circle cx="5.5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="5.5" cy="17" r="1" fill="currentColor" stroke="none" />
      <path d="M9.5 7h9" />
      <path d="M9.5 12h9" />
      <path d="M9.5 17h9" />
    </svg>
  );
}

function SearchIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

function EditDocIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z" />
      <path d="M14 3.5v5h5" />
      <path d="m12 16 3.5-3.5" />
    </svg>
  );
}

function BriefcaseIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2" />
      <path d="M3.5 12.5h17" />
    </svg>
  );
}

function ShieldCheckIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.5 5 6.5v5.5c0 4.6 3 7.8 7 9 4-1.2 7-4.4 7-9V6.5z" />
      <path d="m9.2 12.2 1.8 1.8 3.8-3.8" />
    </svg>
  );
}

function CheckCircleIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.3 2.3 4.7-4.8" />
    </svg>
  );
}

const HYPOTHESES = [
  {
    Icon: DocIcon,
    title: "No clear source",
    description: "Your evidence may not be easy to attribute.",
  },
  {
    Icon: GridIcon,
    title: "Weak structure",
    description: "The answer to this question isn't clearly on your page.",
  },
  {
    Icon: ForkIcon,
    title: "A stronger reference",
    description: "A competitor source may be more citable here.",
  },
  {
    Icon: GlobeIcon,
    title: "Market & surface",
    description: "The gap may be local to this context.",
  },
  {
    Icon: ClockIcon,
    title: "Freshness",
    description: "Your content may be dated for the query.",
  },
  {
    Icon: FrameDotIcon,
    title: "Coverage",
    description: "Or it simply wasn't observed widely enough yet.",
  },
];

const RESPONSIBLE_POINTS = [
  "Improve clarity, evidence and sources.",
  "No model manipulation or fabricated citations.",
  "Human review before anything ships.",
];

const QUALIFYING_CRITERIA = [
  {
    Icon: PromptIcon,
    title: "Prompt",
    description: "The exact question observed.",
  },
  {
    Icon: SparklesIcon,
    title: "Surface",
    description: 'The answer surface — never "all models".',
  },
  {
    Icon: GlobeIcon,
    title: "Market & language",
    description: "The locale of the observation.",
  },
  {
    Icon: ClockIcon,
    title: "Period",
    description: "When it was sampled; volatility noted.",
  },
  {
    Icon: QuoteMarkIcon,
    title: "Observed citation",
    description: "What was cited instead, where exposed.",
  },
  {
    Icon: LockIcon,
    title: "Rights",
    description: "Only rights-qualified observation is used.",
  },
];

const CAPABILITIES = [
  {
    Icon: SparklesIcon,
    title: "AI Visibility",
    description: "Overall presence across AI answers.",
  },
  {
    Icon: QuoteMarkIcon,
    title: "Answer Mentions & Citations",
    description: "Separate mentions from attributed sources.",
  },
  {
    Icon: ForkIcon,
    title: "Entity & Source Intelligence",
    description: "Resolve the sources behind answers.",
  },
  {
    Icon: DocIcon,
    title: "Content Opportunities",
    description: "Turn a gap into a reviewable action.",
  },
  {
    Icon: PromptIcon,
    title: "Prompt Research",
    description: "Find the questions worth investigating.",
  },
  {
    Icon: ListIcon,
    title: "Reports & Workflows",
    description: "Record the decision, reversibly.",
  },
];

const PERSONAS = [
  {
    src: "/images/find/9.png",
    alt: "SEO and AEO specialists reviewing citation data together",
    Icon: SearchIcon,
    title: "SEO / AEO specialists",
    description: "Find and prioritize eligible citation gaps.",
  },
  {
    src: "/images/find/10.png",
    alt: "Fountain pen writing on paper for content teams",
    Icon: EditDocIcon,
    title: "Content teams",
    description: "Make a page a genuinely better source.",
  },
  {
    src: "/images/find/11.png",
    alt: "Digital PR team working across an open workspace",
    Icon: BriefcaseIcon,
    title: "Digital PR",
    description: "Earn references where coverage falls short.",
  },
  {
    src: "/images/find/12.png",
    alt: "Brand and reputation team collaborating at a desk",
    Icon: ShieldCheckIcon,
    title: "Brand & reputation",
    description: "Understand how you're represented, or not.",
  },
];

export default function CitationGapSections() {
  return (
    <>
      <section className="w-full bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[104px]">
          <p className="text-xs font-medium tracking-[0.04em] text-[#179C8B]">
            / Hypotheses, not causes
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-5xl lg:text-[50px] lg:leading-[56px]">
            Why a gap might exist
          </h2>
          <p className="mt-3 text-sm leading-[22px] text-[#5C7073] sm:text-[15px]">
            Possible reasons to investigate — framed as leads, never as proven
            cause.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {HYPOTHESES.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="rounded-[14px] border border-[#E5EEED] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(7,40,44,0.02)]"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="size-4 shrink-0 text-[#14A89B]" />
                  <h3 className="text-sm font-semibold leading-5 text-[#07282C]">
                    {title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-[18px] text-[#5C7073]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F8F8]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[112px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[560px_1fr] lg:gap-16">
            <div className="relative aspect-[16/10.5] w-full overflow-hidden rounded-[20px] bg-[#DCE4E4]">
              <Image
                src="/images/find/8.png"
                alt="Desk workspace with a laptop, coffee mug, notebook, and phone"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start">
              <p className="text-xs font-medium tracking-[0.04em] text-[#179C8B]">
                / Act responsibly
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl lg:text-[50px] lg:leading-[56px]">
                Earn a reference — don&apos;t
                <br />
                force one
              </h2>
              <p className="mt-5 max-w-[500px] text-base leading-7 text-[#4E6466] sm:text-[17px] sm:leading-[28px]">
                Closing a gap means making your content a genuinely better
                source: clearer, better-evidenced, more complete. ZoiQuest
                won&apos;t manipulate models, fake citations, or auto-publish to
                &ldquo;force&rdquo; an inclusion that wouldn&apos;t last.
              </p>

              <ul className="mt-7 flex flex-col gap-3.5">
                {RESPONSIBLE_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-sm leading-6 text-[#4E6466] sm:text-[15px]"
                  >
                    <CheckCircleIcon className="size-4 shrink-0 text-[#00C8B8]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[104px]">
          <p className="text-xs font-medium tracking-[0.04em] text-[#179C8B]">
            / Evidence on every gap
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-5xl lg:text-[50px] lg:leading-[56px]">
            What qualifies a citation gap
          </h2>
          <p className="mt-3 text-sm leading-[22px] text-[#5C7073] sm:text-[15px]">
            So a gap is a defensible observation — not a hunch.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {QUALIFYING_CRITERIA.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="rounded-[14px] border border-[#E5EEED] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(7,40,44,0.02)]"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="size-4 shrink-0 text-[#14A89B]" />
                  <h3 className="text-sm font-semibold leading-5 text-[#07282C]">
                    {title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-[18px] text-[#5C7073]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[104px]">
          <p className="text-xs font-medium tracking-[0.04em] text-[#179C8B]">
            / The toolkit
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-5xl lg:text-[50px] lg:leading-[56px]">
            The capabilities behind this use case
          </h2>
          <p className="mt-3 text-sm leading-[22px] text-[#5C7073] sm:text-[15px]">
            Each a distinct capability — linked only when approved and live.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {CAPABILITIES.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="rounded-[14px] border border-[#E5EEED] bg-white px-5 py-4 shadow-[0_1px_2px_rgba(7,40,44,0.02)]"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="size-4 shrink-0 text-[#14A89B]" />
                  <h3 className="text-sm font-semibold leading-5 text-[#07282C]">
                    {title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-[18px] text-[#5C7073]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F4F8F8]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[112px]">
          <p className="text-xs font-medium tracking-[0.04em] text-[#179C8B]">
            / Who it&apos;s for
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-[#07282C] sm:text-5xl lg:text-[50px] lg:leading-[56px]">
            The people chasing the gap
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PERSONAS.map(({ src, alt, Icon, title, description }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_1px_2px_rgba(7,40,44,0.03)]"
              >
                <div className="relative h-[156px] w-full overflow-hidden bg-[#E5ECEC]">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-[10px] border border-[#E3ECEC] bg-white text-[#14A89B] shadow-xs">
                    <Icon className="size-4" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                  <h3 className="text-[15px] font-semibold leading-5 tracking-[-0.015em] text-[#07282C]">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-[18px] text-[#5C7073]">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
