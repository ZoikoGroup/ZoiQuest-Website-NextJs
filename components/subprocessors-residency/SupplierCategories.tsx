import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

function CloudHostingIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2"
        y="3"
        width="12"
        height="4"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="2"
        y="9"
        width="12"
        height="4"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="4.5" cy="5" r="0.7" fill="currentColor" />
      <circle cx="4.5" cy="11" r="0.7" fill="currentColor" />
    </svg>
  );
}

function EmailDeliveryIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="2"
        y="3.25"
        width="12"
        height="9.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="m2.5 4.25 5.5 4.25 5.5-4.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SupportToolsIcon() {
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

function AnalyticsIcon() {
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

function BillingIcon() {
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

function AiProvidersIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-4 shrink-0 text-[#0E7A72]"
    >
      <rect
        x="3"
        y="4.5"
        width="10"
        height="8.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 2v2.5M6 8.25v1M10 8.25v1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SUPPLIER_ROWS = [
  {
    category: "Cloud hosting",
    legalEntity: "Not published",
    role: "Under review",
    locations: "Unknown",
    reviewed: "15/05/2026",
    Icon: CloudHostingIcon,
  },
  {
    category: "Email delivery",
    legalEntity: "Not published",
    role: "Under review",
    locations: "Unknown",
    reviewed: "26/08/2026",
    Icon: EmailDeliveryIcon,
  },
  {
    category: "Customer support tools",
    legalEntity: "Not published",
    role: "Under review",
    locations: "Unknown",
    reviewed: "08/09/2026",
    Icon: SupportToolsIcon,
  },
  {
    category: "Product analytics",
    legalEntity: "Not published",
    role: "Under review",
    locations: "Unknown",
    reviewed: "22/09/2026",
    Icon: AnalyticsIcon,
  },
  {
    category: "Billing & payments",
    legalEntity: "Not published",
    role: "Under review",
    locations: "Unknown",
    reviewed: "11/10/2026",
    Icon: BillingIcon,
  },
  {
    category: "AI model providers",
    legalEntity: "Not published",
    role: "Under review",
    locations: "Unknown",
    reviewed: "28/11/2026",
    Icon: AiProvidersIcon,
  },
];

/** Section 03 — SUPPLIER CATEGORIES (Activity types first. Names once they're verified.) */
export default function SupplierCategories() {
  return (
    <section
      id="supplier-categories"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,560fr)_minmax(0,518fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Supplier categories
            </p>
            <h2 className="mt-2.5 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Activity types first. Names
              <br className="hidden sm:inline" /> once they&apos;re verified.
            </h2>
            <p className="mt-4 max-w-[490px] text-[14.5px] leading-[23px] text-[#51696B] sm:text-[15.5px] sm:leading-[25px]">
              The verified supplier list isn&apos;t published yet, so we show
              the kinds of activity that may involve providers. No vendor names
              are guessed.
            </p>
          </div>

          <div className="relative aspect-[518/310] w-full overflow-hidden rounded-[20px] bg-[#0A3D44]">
            <Image
              src="/images/sub/7.png"
              alt="Cloud security and infrastructure visualization"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)] lg:mt-12">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-[#07282C] text-[12.5px] font-bold leading-[18px] text-white">
                  <th className="px-6 py-4">Activity category</th>
                  <th className="px-6 py-4">Legal entity</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Locations</th>
                  <th className="px-6 py-4">Reviewed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F3] text-[13.5px] leading-[20px]">
                {SUPPLIER_ROWS.map(
                  ({
                    category,
                    legalEntity,
                    role,
                    locations,
                    reviewed,
                    Icon,
                  }) => (
                    <tr
                      key={category}
                      className="transition-colors hover:bg-[#F9FCFC]"
                    >
                      <td className="px-6 py-4 font-bold text-[#07282C]">
                        <div className="flex items-center gap-2.5">
                          <Icon />
                          <span>{category}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#51696B]">
                        {legalEntity}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center rounded-full bg-[#FDF5DC] px-3 py-1 text-[12px] font-semibold leading-[16px] text-[#8F6500]">
                          {role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[#51696B]">{locations}</td>
                      <td className="px-6 py-4 text-[#51696B]">{reviewed}</td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-[12px] leading-[18px] text-[#6B8284]">
          These are illustrative categories, not a confirmed list of what
          ZoiQuest uses.
        </p>
      </div>
    </section>
  );
}
