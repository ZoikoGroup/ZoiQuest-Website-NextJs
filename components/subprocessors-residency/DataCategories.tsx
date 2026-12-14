import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function CustomerContentIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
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

function IdentifiersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="8"
        cy="8"
        rx="2.75"
        ry="6.25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M1.95 6h12.1M1.95 10h12.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LogsIcon() {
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

function MetadataIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="m8 2 5.25 3L8 8 2.75 5 8 2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="m2.75 8 5.25 3 5.25-3M2.75 11 8 14l5.25-3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TelemetryIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <path
        d="M1.75 8.5h2.5l1.6-4.25 2.6 7.5 1.85-4.75 1.4 1.5h2.55"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BillingRecordsIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2.75"
        y="2"
        width="10.5"
        height="12"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M5.25 5.5h5.5M5.25 8h5.5M5.25 10.5h3.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const DATA_CATEGORIES = [
  {
    title: "Customer content",
    description: "Reports, prompts, uploads",
    Icon: CustomerContentIcon,
  },
  {
    title: "Identifiers",
    description: "Account and user details",
    Icon: IdentifiersIcon,
  },
  {
    title: "Logs",
    description: "Security and audit events",
    Icon: LogsIcon,
  },
  {
    title: "Metadata",
    description: "Configuration and usage settings",
    Icon: MetadataIcon,
  },
  {
    title: "Telemetry",
    description: "Performance and error signals",
    Icon: TelemetryIcon,
  },
  {
    title: "Billing records",
    description: "Invoices and payment status",
    Icon: BillingRecordsIcon,
  },
];

/** Section 05 — DATA CATEGORIES (Different data, different paths) */
export default function DataCategories() {
  return (
    <section
      id="data-categories"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,470fr)_minmax(0,660fr)] lg:gap-12">
          <div className="relative aspect-[470/540] w-full overflow-hidden rounded-[22px] bg-[#0A3D44]">
            <Image
              src="/images/sub/14.png"
              alt="Team members discussing data analytics charts in front of a display"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[2%_center]"
            />
          </div>

          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Data categories
            </p>
            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Different data, different
              <br />
              paths
            </h2>
            <p className="mt-4 max-w-[540px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
              Location facts are stated for each data category, because each one
              may travel a different way.
            </p>

            <div className="mt-7 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              {DATA_CATEGORIES.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-[14px] border border-[#E3ECEC] bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(7,40,44,0.03)]"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center">
                    <Icon />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-bold leading-[19px] text-[#07282C]">
                      {title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[17px] text-[#6B8284]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
