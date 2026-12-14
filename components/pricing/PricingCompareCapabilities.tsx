import { CONTAINER } from "@/components/rank-tracking/ui";

type CellTone = "proposed" | "conditional" | "muted" | "review" | "negotiated";

interface MatrixCell {
  label: string;
  footnote?: "1" | "2";
  tone: CellTone;
}

interface CapabilityRow {
  capability: string;
  discover: MatrixCell;
  growth: MatrixCell;
  scale: MatrixCell;
  enterprise: MatrixCell;
}

const CAPABILITY_ROWS: readonly CapabilityRow[] = [
  {
    capability: "Search visibility research",
    discover: { label: "Proposed", tone: "proposed" },
    growth: { label: "Proposed", tone: "proposed" },
    scale: { label: "Proposed", tone: "proposed" },
    enterprise: { label: "Proposed", tone: "proposed" },
  },
  {
    capability: "AI answer presence",
    discover: { label: "Conditional", footnote: "1", tone: "conditional" },
    growth: { label: "Proposed", tone: "proposed" },
    scale: { label: "Proposed", tone: "proposed" },
    enterprise: { label: "Proposed", tone: "proposed" },
  },
  {
    capability: "Market demand insight",
    discover: { label: "Not included", tone: "muted" },
    growth: { label: "Conditional", footnote: "1", tone: "conditional" },
    scale: { label: "Proposed", tone: "proposed" },
    enterprise: { label: "Proposed", tone: "proposed" },
  },
  {
    capability: "Team collaboration",
    discover: { label: "Not included", tone: "muted" },
    growth: { label: "Proposed", tone: "proposed" },
    scale: { label: "Proposed", tone: "proposed" },
    enterprise: { label: "Proposed", tone: "proposed" },
  },
  {
    capability: "Governance & roles",
    discover: { label: "Not included", tone: "muted" },
    growth: { label: "Not included", tone: "muted" },
    scale: { label: "Proposed", tone: "proposed" },
    enterprise: { label: "Proposed", tone: "proposed" },
  },
  {
    capability: "API access",
    discover: { label: "Not included", tone: "muted" },
    growth: { label: "Not included", tone: "muted" },
    scale: { label: "Under review", footnote: "2", tone: "review" },
    enterprise: { label: "Under review", footnote: "2", tone: "review" },
  },
  {
    capability: "Agent workflows & MCP",
    discover: { label: "Not included", tone: "muted" },
    growth: { label: "Not included", tone: "muted" },
    scale: { label: "Under review", footnote: "2", tone: "review" },
    enterprise: { label: "Under review", footnote: "2", tone: "review" },
  },
  {
    capability: "Usage limits",
    discover: { label: "Not published", tone: "muted" },
    growth: { label: "Not published", tone: "muted" },
    scale: { label: "Not published", tone: "muted" },
    enterprise: { label: "Negotiated", tone: "negotiated" },
  },
] as const;

function getCellClasses(tone: CellTone, isScaleColumn: boolean): string {
  switch (tone) {
    case "proposed":
      return "font-semibold text-[#0E7A72]";
    case "conditional":
      return "font-semibold text-[#9A6B13]";
    case "review":
      return isScaleColumn
        ? "font-medium text-[#51696B]"
        : "font-medium text-[#6B8284]";
    case "negotiated":
      return "font-bold text-[#07282C]";
    case "muted":
    default:
      return "font-normal text-[#7D9294]";
  }
}

function renderMatrixCell(cell: MatrixCell, isScaleColumn: boolean) {
  return (
    <span className={getCellClasses(cell.tone, isScaleColumn)}>
      {cell.label}
      {cell.footnote && (
        <sup className="ml-0.5 text-[9.5px] font-bold leading-none">
          {cell.footnote}
        </sup>
      )}
    </span>
  );
}

/** Section 04 — COMPARE CAPABILITIES (Words instead of ticks) */
export default function PricingCompareCapabilities() {
  return (
    <section
      id="compare-capabilities"
      className="w-full bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[540px]">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Compare capabilities
            </p>
            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Words instead of ticks
            </h2>
          </div>

          <p className="max-w-[440px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
            Each cell says how far a capability is defined for that plan. Some
            features depend on source licences or releases, and they say so.
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)] lg:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E3ECEC] text-[13px] font-bold leading-[18px]">
                  <th className="w-[24%] bg-[#F4F8F8] px-6 py-4 font-semibold text-[#6B8284]">
                    Capability
                  </th>
                  <th className="w-[15%] bg-[#F4F8F8] px-5 py-4 text-[#07282C]">
                    Discover
                  </th>
                  <th className="w-[15%] bg-[#F4F8F8] px-5 py-4 text-[#07282C]">
                    Growth
                  </th>
                  <th className="w-[23%] bg-[#0A494E] px-6 py-4 text-white">
                    Scale
                  </th>
                  <th className="w-[23%] bg-[#062428] px-6 py-4 text-white">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F3] text-[12.5px] leading-[18px]">
                {CAPABILITY_ROWS.map(
                  ({ capability, discover, growth, scale, enterprise }) => (
                    <tr
                      key={capability}
                      className="transition-colors hover:bg-[#FAFDFD]"
                    >
                      <td className="bg-white px-6 py-4 font-bold text-[#07282C]">
                        {capability}
                      </td>
                      <td className="bg-white px-5 py-4">
                        {renderMatrixCell(discover, false)}
                      </td>
                      <td className="bg-white px-5 py-4">
                        {renderMatrixCell(growth, false)}
                      </td>
                      <td className="bg-[#F2FAF9] px-6 py-4">
                        {renderMatrixCell(scale, true)}
                      </td>
                      <td className="bg-white px-6 py-4">
                        {renderMatrixCell(enterprise, false)}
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
