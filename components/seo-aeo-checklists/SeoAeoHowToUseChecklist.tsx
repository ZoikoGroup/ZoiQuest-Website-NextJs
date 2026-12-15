import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function PickChecklistIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="m2.75 4.25.8.8 1.45-1.55M2.75 8.25l.8.8 1.45-1.55M2.75 12.25l.8.8 1.45-1.55M7.25 4.25h6M7.25 8.25h6M7.25 12.25h6"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReadStepBookIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M8 4.25C6.8 3.3 4.8 3 2.5 3.25v8.5c2.3-.25 4.3.05 5.5 1m0-8.5c1.2-.95 3.2-1.25 5.5-1v8.5c-2.3-.25-4.3.05-5.5 1m0-8.5v8.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckPageMagnifierIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <circle
        cx="7.25"
        cy="7.25"
        r="4.25"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="m10.5 10.5 3 3M5.75 7.25l1 1 2-2.25"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RecordResultPencilIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="m10.75 2.75 2.5 2.5-7.75 7.75-3.25.75.75-3.25 7.75-7.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 4 12 6.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function KeepEvidencePaperclipIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#C9ECE9]"
    >
      <path
        d="M10.5 4.75 5.65 9.6a1.5 1.5 0 0 0 2.12 2.12l5.2-5.2a2.75 2.75 0 0 0-3.89-3.89L3.9 7.81a4 4 0 0 0 5.66 5.66l4.19-4.19"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CHECKLIST_STEPS = [
  {
    step: "01",
    title: "Pick a checklist",
    description: "SEO or AEO, whichever fits the page.",
    highlighted: false,
    Icon: PickChecklistIcon,
  },
  {
    step: "02",
    title: "Read the step",
    description: "What it checks and why.",
    highlighted: false,
    Icon: ReadStepBookIcon,
  },
  {
    step: "03",
    title: "Check your page",
    description: "Using the method described.",
    highlighted: false,
    Icon: CheckPageMagnifierIcon,
  },
  {
    step: "04",
    title: "Record a result",
    description: "Pass, Fail, Blocked or N/A, with a date.",
    highlighted: false,
    Icon: RecordResultPencilIcon,
  },
  {
    step: "05",
    title: "Keep the evidence",
    description: "So you can show it, and re-check later.",
    highlighted: true,
    Icon: KeepEvidencePaperclipIcon,
  },
] as const;

/** Section 04 — HOW TO USE A CHECKLIST (Five steps, all on your side) */
export default function SeoAeoHowToUseChecklist() {
  return (
    <section
      id="how-to-use-checklist"
      className="w-full bg-[#062428] py-16 sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / How to use a checklist
            </p>

            <h2 className="mt-2 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[46px]">
              Five steps, all on your side
            </h2>
          </div>

          <p className="max-w-[430px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
            Nothing is sent to us. You check your own pages and keep your own
            notes.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[minmax(0,665fr)_minmax(0,435fr)] lg:items-stretch">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CHECKLIST_STEPS.map(
              ({ step, title, description, highlighted, Icon }) => (
                <article
                  key={step}
                  className={`flex min-h-[172px] flex-col justify-between rounded-[16px] p-5 text-white ${
                    highlighted
                      ? "border border-[#2A7F85] bg-[#16585E] shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
                      : "border border-white/10 bg-[#0A2E33]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex size-8 items-center justify-center rounded-[8px] ${
                        highlighted ? "bg-white/15" : "bg-[#0E3F45]"
                      }`}
                    >
                      <Icon />
                    </span>

                    <span
                      className={`text-[11px] font-semibold leading-[14px] ${
                        highlighted ? "text-[#A7D8D9]" : "text-[#6D8A8D]"
                      }`}
                    >
                      {step}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-[15px] font-bold leading-[20px] text-white">
                      {title}
                    </h3>
                    <p
                      className={`mt-1.5 text-[12px] leading-[18px] ${
                        highlighted ? "text-[#D4ECEC]" : "text-[#9EB7B9]"
                      }`}
                    >
                      {description}
                    </p>
                  </div>
                </article>
              ),
            )}
          </div>

          <div className="relative min-h-[280px] w-full overflow-hidden rounded-[22px] bg-[#0A2E33] shadow-[0_14px_36px_rgba(0,0,0,0.28)] sm:min-h-[340px] lg:min-h-full">
            <Image
              src="/images/seo/3.png"
              alt="Two colleagues reviewing page checklist steps together on laptops in a workspace"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
