import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function DirectiveCameraIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M2.5 5.25A1.25 1.25 0 0 1 3.75 4h1.3l.9-1.25h4.1l.9 1.25h1.3A1.25 1.25 0 0 1 13.5 5.25v6.5A1.25 1.25 0 0 1 12.25 13h-8.5A1.25 1.25 0 0 1 2.5 11.75v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

function ValidatorCheckBadgeIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function ClaimLedgerTableIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.75"
        y="2.75"
        width="10.5"
        height="10.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2.75 6.25h10.5M2.75 9.75h10.5M6.25 6.25v7"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function MethodSheetNoteIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M9.5 2.75H4.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h7.5a1.5 1.5 0 0 0 1.5-1.5V6.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m11.25 2.5 2.25 2.25-4.75 4.75H6.5V7.25l4.75-4.75Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const EVIDENCE_CARDS = [
  {
    title: "Directive snapshot",
    description: "The robots and canonical values you saw, with the date.",
    image: "/images/seo/10.png",
    imageAlt:
      "Laptop screen showing captured robots and canonical directive settings with timestamps",
    Icon: DirectiveCameraIcon,
  },
  {
    title: "Validator record",
    description: "Structured-data test output for the live page.",
    image: "/images/seo/11.png",
    imageAlt:
      "Hands reviewing structured-data validator test results on a tablet and printed sheet",
    Icon: ValidatorCheckBadgeIcon,
  },
  {
    title: "Claim ledger",
    description: "Each key claim, its source and when it was reviewed.",
    image: "/images/seo/12.png",
    imageAlt:
      "Laptop displaying a structured ledger of verified claims alongside open notebooks",
    Icon: ClaimLedgerTableIcon,
  },
  {
    title: "Method sheet",
    description: "How you sampled AI answers, with examples marked synthetic.",
    image: "/images/seo/13.png",
    imageAlt:
      "Team members reviewing an AI answer sampling methodology chart on a laptop",
    Icon: MethodSheetNoteIcon,
  },
] as const;

/** Section 11 — EVIDENCE (Keep proof, not just ticks) */
export default function SeoAeoEvidence() {
  return (
    <section
      id="evidence"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Evidence
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Keep proof, not just ticks
            </h2>
          </div>

          <p className="max-w-[445px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            A dated record of what you saw makes a result you can defend, and
            lets you re-check later.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {EVIDENCE_CARDS.map(
            ({ title, description, image, imageAlt, Icon }) => (
              <article
                key={title}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEC] bg-white shadow-[0_4px_20px_rgba(7,40,44,0.04)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E7EFEF]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <Icon />
                    <h3 className="text-[14.5px] font-bold leading-[20px] text-[#07282C]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-2 text-[12px] leading-[18px] text-[#51696B]">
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
