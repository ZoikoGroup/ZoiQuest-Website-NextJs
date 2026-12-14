import { CONTAINER } from "@/components/rank-tracking/ui";

const HISTORY_ROWS = [
  {
    version: "1.0",
    effectiveDate: "12/05/2026",
    change: "First publication of the verified supplier list",
    status: "Pending review",
    statusVariant: "pending" as const,
  },
  {
    version: "0.9",
    effectiveDate: "08/11/2025",
    change: "Location dimensions defined; facts not yet verified",
    status: "Draft",
    statusVariant: "draft" as const,
  },
];

/** Section 09 — CHANGE HISTORY (Every published change, versioned) */
export default function ChangeHistory() {
  return (
    <section
      id="change-history"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Change history
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Every published change,
              <br />
              versioned
            </h2>
          </div>

          <p className="max-w-[440px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Entries start once the first list is published. Past entries are
            never added after the fact.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)] lg:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E3ECEC] bg-[#F3F8F8] text-[12.5px] font-bold leading-[18px] text-[#51696B]">
                  <th className="w-[15%] px-6 py-4">Version</th>
                  <th className="w-[20%] px-6 py-4">Effective date</th>
                  <th className="w-[45%] px-6 py-4">Change</th>
                  <th className="w-[20%] px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F3] text-[13.5px] leading-[20px]">
                {HISTORY_ROWS.map(
                  ({
                    version,
                    effectiveDate,
                    change,
                    status,
                    statusVariant,
                  }) => (
                    <tr
                      key={version}
                      className="transition-colors hover:bg-[#F9FCFC]"
                    >
                      <td className="px-6 py-4 font-bold text-[#07282C]">
                        {version}
                      </td>
                      <td className="px-6 py-4 text-[#6B8284]">
                        {effectiveDate}
                      </td>
                      <td className="px-6 py-4 text-[#07282C]">{change}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold leading-[16px] ${
                            statusVariant === "pending"
                              ? "bg-[#FDF5DC] text-[#8F6500]"
                              : "bg-[#EEF4F4] text-[#51696B]"
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
