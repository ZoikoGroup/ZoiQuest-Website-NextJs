import { CONTAINER } from "@/components/rank-tracking/ui";

type OfferStatusTone = "pending" | "draft";

interface OfferUpdateEntry {
  version: string;
  date: string;
  change: string;
  status: string;
  tone: OfferStatusTone;
}

const OFFER_UPDATES: readonly OfferUpdateEntry[] = [
  {
    version: "1.0",
    date: "[DATE]",
    change: "First publication of signed plans and prices",
    status: "Pending sign-off",
    tone: "pending",
  },
  {
    version: "0.9",
    date: "[DATE]",
    change: "Capability packaging proposed. No prices.",
    status: "Draft",
    tone: "draft",
  },
] as const;

/** Section 13 — OFFER UPDATES (Changes are dated, never quietly rewritten) */
export default function PricingOfferUpdates() {
  return (
    <section
      id="offer-updates"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Offer updates
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Changes are dated, never
              <br />
              quietly rewritten
            </h2>
          </div>

          <p className="max-w-[450px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            When an offer is corrected or withdrawn, the reason and the date are
            recorded here, and earlier terms stay on record.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[16px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)] lg:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#062428] text-[12.5px] font-bold leading-[18px] text-white">
                  <th className="w-[15%] px-6 py-3.5">Version</th>
                  <th className="w-[18%] px-5 py-3.5">Date</th>
                  <th className="w-[49%] px-5 py-3.5">Change</th>
                  <th className="w-[18%] px-6 py-3.5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F3] text-[12.5px] leading-[18px]">
                {OFFER_UPDATES.map(
                  ({ version, date, change, status, tone }) => {
                    const isPending = tone === "pending";

                    return (
                      <tr
                        key={`${version}-${change}`}
                        className="transition-colors hover:bg-[#FAFDFD]"
                      >
                        <td className="px-6 py-4 font-bold text-[#07282C]">
                          {version}
                        </td>
                        <td className="px-5 py-4 font-mono text-[12px] text-[#8FA9AC]">
                          {date}
                        </td>
                        <td className="px-5 py-4 text-[#51696B]">{change}</td>
                        <td className="px-6 py-4 text-right">
                          <span
                            className={`inline-flex items-center rounded-full px-3 py-1 text-[10.5px] font-semibold leading-[14px] ${
                              isPending
                                ? "bg-[#FDF3D7] text-[#9A6700]"
                                : "bg-[#F1F5F5] text-[#6B8284]"
                            }`}
                          >
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  },
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
