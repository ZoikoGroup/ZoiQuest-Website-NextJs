function GlobeStepIcon({ className }: { className?: string }) {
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

function SampleStepIcon({ className }: { className?: string }) {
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

function ClassifyStepIcon({ className }: { className?: string }) {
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
      <path d="m12 4 8 4.5-8 4.5-8-4.5Z" />
      <path d="m4 12.5 8 4.5 8-4.5" />
      <path d="m4 16.5 8 4.5 8-4.5" />
    </svg>
  );
}

function QualifyStepIcon({ className }: { className?: string }) {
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
      <circle cx="11.5" cy="14.5" r="2" />
    </svg>
  );
}

function PrioritizeStepIcon({ className }: { className?: string }) {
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

const STEPS = [
  {
    number: "01",
    Icon: GlobeStepIcon,
    title: "Define",
    description: "The questions and markets that matter.",
  },
  {
    number: "02",
    Icon: SampleStepIcon,
    title: "Sample",
    description: "Rights-qualified answers, not a census.",
  },
  {
    number: "03",
    Icon: ClassifyStepIcon,
    title: "Classify",
    description: "Mention, citation and absence, distinctly.",
  },
  {
    number: "04",
    Icon: QualifyStepIcon,
    title: "Qualify",
    description: "Confirm it's a real, eligible gap.",
  },
  {
    number: "05",
    Icon: PrioritizeStepIcon,
    title: "Prioritize",
    description: "Rank by evidence and relevance.",
  },
];

/** Section 6 — The workflow (Define, sample, classify, qualify, prioritize) */
export default function WorkflowSteps() {
  return (
    <section className="w-full bg-[#052326]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[112px]">
        <p className="text-xs font-medium tracking-[0.04em] text-[#17B8A6]">
          / The workflow
        </p>

        <h2 className="mt-2.5 text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-5xl lg:text-[48px] lg:leading-[54px]">
          Define, sample, classify, qualify, prioritize
        </h2>

        <p className="mt-3 text-sm leading-[22px] text-[#7E989A] sm:text-[15px]">
          How a gap becomes a prioritized, reviewable opportunity — with a human
          at the end.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {STEPS.map(({ number, Icon, title, description }, index) => (
            <div
              key={number}
              className="flex items-center lg:last:flex-none lg:flex-1"
            >
              <div className="flex h-full w-full flex-col justify-between rounded-[14px] border border-white/10 bg-[#0A2E32]/90 p-5">
                <div className="flex items-start justify-between">
                  <div className="flex size-9 items-center justify-center rounded-[9px] border border-[#14B8A6]/25 bg-[#0D3C40] text-[#17B8A6]">
                    <Icon className="size-4" />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#5A7578]">
                    {number}
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="text-[15px] font-semibold leading-5 text-white">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-[18px] text-[#7E989A]">
                    {description}
                  </p>
                </div>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden h-px w-3 shrink-0 bg-white/15 lg:block"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
