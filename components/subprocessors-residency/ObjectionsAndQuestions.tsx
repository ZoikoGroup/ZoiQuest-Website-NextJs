import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className="size-[18px] shrink-0 text-[#07282C]"
    >
      <path
        d="M3.75 9h10.5m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NoticeInboxIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M2.75 8a5.25 5.25 0 1 0 1.4-3.55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M2.75 2.5v2.25H5M8 5.25V8l2 1.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SupplierEvidenceIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-4 shrink-0 text-[#00C8B8]"
    >
      <path
        d="M4 2.25h5.5l2.75 2.75v8.75H4V2.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 2.25V5h2.75M6.25 8h3.5M6.25 10.75h2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const INFO_CARDS = [
  {
    title: "Notice inbox & objections: not yet available",
    description:
      "Needs sign-in, tenant checks and contract mapping before it opens.",
    Icon: NoticeInboxIcon,
  },
  {
    title: "Supplier evidence requests",
    description:
      "Reviewed metadata and redacted documents only; never raw audit reports.",
    Icon: SupplierEvidenceIcon,
  },
];

/** Section 11 — OBJECTIONS & QUESTIONS (Have a question about a provider or a location?) */
export default function ObjectionsAndQuestions() {
  return (
    <section
      id="objections-and-questions"
      className="w-full bg-[#062428] py-16 sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,560fr)_minmax(0,518fr)] lg:gap-14">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / Objections &amp; questions
            </p>

            <h2 className="mt-2.5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[46px]">
              Have a question about a
              <br />
              provider or a location?
            </h2>

            <p className="mt-4 max-w-[500px] text-[14.5px] leading-[23px] text-[#9EB7B9] sm:text-[15.5px] sm:leading-[25px]">
              Objections follow the process in your data processing agreement. A
              signed-in route for notices and objections will appear here once
              it&apos;s built. Until then, check your agreement.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/privacy-center"
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-6 text-[14.5px] font-bold leading-[20px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Go to Privacy Center</span>
                <ArrowRightIcon />
              </Link>

              <Link
                href="/security"
                className="inline-flex h-[50px] items-center justify-center rounded-full border border-white/25 bg-white/[0.04] px-6 text-[14.5px] font-bold leading-[20px] text-white transition-colors hover:bg-white/10"
              >
                <span>Read the Security overview</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {INFO_CARDS.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 rounded-[16px] border border-white/15 bg-[#0B3237] px-6 py-5"
              >
                <Icon />
                <div className="min-w-0">
                  <h3 className="text-[15px] font-bold leading-[21px] text-white">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[19px] text-[#9EB7B9]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
