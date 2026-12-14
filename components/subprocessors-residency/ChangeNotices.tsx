import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function RiskReviewIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="8" cy="8" r="2.25" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m4.1 4.1 2.2 2.2M11.9 4.1 9.7 6.3M4.1 11.9l2.2-2.2M11.9 11.9 9.7 9.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ContractCheckIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M5 2.25h7.25v9.5a2 2 0 0 1-2 2H3.75v-2.5H5V2.25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M7.25 5.5h2.5M7.25 8h2.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NoticeSentIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M8 2.25a4 4 0 0 1 4 4v2.6l1.25 1.9H2.75L4 8.85v-2.6a4 4 0 0 1 4-4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 12.75a1.6 1.6 0 0 0 3 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ObjectionRouteIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M7.5 3.5V8m2-3.75V8m2-2.75V9.5a3.75 3.75 0 0 1-3.75 3.75h-.5A3.75 3.75 0 0 1 3.5 9.5V7.75a1 1 0 0 1 2 0V8.5V4.25a1 1 0 0 1 2 0Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChangeLogIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#00C8B8]"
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

const CHANGE_STEPS = [
  {
    step: "01",
    title: "Risk review",
    description: "The new or replacement provider is assessed.",
    Icon: RiskReviewIcon,
    featured: false,
  },
  {
    step: "02",
    title: "Contract check",
    description: "We find out which customers' agreements require notice.",
    Icon: ContractCheckIcon,
    featured: false,
  },
  {
    step: "03",
    title: "Notice sent",
    description:
      "Through the approved channel, with a record that it was sent.",
    Icon: NoticeSentIcon,
    featured: false,
  },
  {
    step: "04",
    title: "Objection route",
    description: "As your agreement defines, with identity checks.",
    Icon: ObjectionRouteIcon,
    featured: false,
  },
  {
    step: "05",
    title: "Change log",
    description: "A versioned public entry, with the effective date.",
    Icon: ChangeLogIcon,
    featured: true,
  },
];

/** Section 08 — CHANGE NOTICES (How supplier changes reach you) */
export default function ChangeNotices() {
  return (
    <section
      id="change-notices"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="rounded-[28px] bg-[#F3F8F8] px-6 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,520fr)_minmax(0,518fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
                / Change notices
              </p>

              <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
                How supplier changes
                <br />
                reach you
              </h2>

              <p className="mt-4 max-w-[460px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
                Where your agreement provides for change notices, they come
                through the approved channel. There&apos;s no universal 30-day
                objection period. Your contract decides.
              </p>
            </div>

            <div className="relative aspect-[518/310] w-full overflow-hidden rounded-[20px] bg-[#0A3D44]">
              <Image
                src="/images/sub/18.png"
                alt="Team reviewing supplier change analytics and dashboards"
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-5">
            {CHANGE_STEPS.map(
              ({ step, title, description, Icon, featured }) => (
                <article
                  key={step}
                  className={`flex flex-col rounded-[16px] p-5 ${
                    featured
                      ? "bg-[#0F494E] text-white shadow-[0_10px_28px_rgba(7,40,44,0.14)]"
                      : "border border-[#E3ECEC] bg-white text-[#07282C] shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
                  }`}
                >
                  <span
                    className={`text-[12px] font-bold leading-[16px] ${
                      featured ? "text-[#00C8B8]" : "text-[#0E7A72]"
                    }`}
                  >
                    {step}
                  </span>

                  <div className="mt-2 flex items-center gap-2">
                    <Icon />
                    <h3
                      className={`text-[14.5px] font-bold leading-[20px] ${
                        featured ? "text-white" : "text-[#07282C]"
                      }`}
                    >
                      {title}
                    </h3>
                  </div>

                  <p
                    className={`mt-2.5 text-[12.5px] leading-[18px] ${
                      featured ? "text-[#C9DADB]" : "text-[#51696B]"
                    }`}
                  >
                    {description}
                  </p>
                </article>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
