import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

type Status = "Available" | "Partial" | "Not eligible" | "N/A";

const MARKETS = ["[Market 1]", "[Market 2]", "[Market 3]", "[Market 4]"];

const MATRIX: Array<{ source: string; cells: Status[] }> = [
  {
    source: "[Search source]",
    cells: ["Available", "Available", "Partial", "Not eligible"],
  },
  {
    source: "[AI answer source]",
    cells: ["Partial", "Available", "N/A", "N/A"],
  },
  {
    source: "[Market source]",
    cells: ["Available", "Not eligible", "Partial", "Available"],
  },
];

const STATUS_CONFIG: Record<
  Status,
  { icon: string; cellClass: string; swatchClass: string; legendLabel: string }
> = {
  Available: {
    icon: "/images/compare-countries/icons/grid-available.svg",
    cellClass: "bg-[#00C8B8] text-[#07282C]",
    swatchClass: "bg-[#00C8B8]",
    legendLabel: "Available",
  },
  Partial: {
    icon: "/images/compare-countries/icons/grid-partial.svg",
    cellClass: "bg-[#BFE9E3] text-[#10535A]",
    swatchClass: "bg-[#BFE9E3]",
    legendLabel: "Partial",
  },
  "Not eligible": {
    icon: "/images/compare-countries/icons/grid-not-eligible.svg",
    cellClass: "bg-[#E5ECEC] text-[#5B6B6D]",
    swatchClass: "bg-[#E5ECEC]",
    legendLabel: "Not eligible",
  },
  "N/A": {
    icon: "/images/compare-countries/icons/grid-na.svg",
    cellClass: "border border-dashed border-[#9FB6B8] bg-white text-[#5B6B6D]",
    swatchClass: "border border-dashed border-[#9FB6B8] bg-white",
    legendLabel: "N/A: no observation, not zero",
  },
};

/** Section 09 — COVERAGE GRID (Not available is not zero) */
export default function CoverageGrid() {
  return (
    <section
      id="coverage-grid"
      className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Coverage &amp; freshness
              </p>
              <SplitText
                as="h2"
                text="Not available is not zero"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                A coverage view shows where eligible observations exist. No
                <br className="hidden md:inline" /> percentages are invented, and
                a blank is an honest blank.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-x-auto lg:mt-16">
            <div
              role="table"
              aria-label="Illustrative coverage by source and market"
              className="min-w-[820px] space-y-2.5"
            >
              <div
                role="row"
                className="grid grid-cols-[200px_repeat(4,1fr)] items-center gap-2.5 pb-1"
              >
                <div role="columnheader" />
                {MARKETS.map((m) => (
                  <div
                    key={m}
                    role="columnheader"
                    className="text-center text-[13px] font-bold leading-[16.57px] text-[#4A5F62]"
                  >
                    {m}
                  </div>
                ))}
              </div>

              {MATRIX.map((row) => (
                <div
                  key={row.source}
                  role="row"
                  className="grid grid-cols-[200px_repeat(4,1fr)] items-center gap-2.5"
                >
                  <div
                    role="rowheader"
                    className="text-[15px] font-bold leading-[19.12px] text-[#07282C]"
                  >
                    {row.source}
                  </div>
                  {row.cells.map((cell, idx) => {
                    const cfg = STATUS_CONFIG[cell];
                    return (
                      <div
                        key={idx}
                        role="cell"
                        className={`flex h-14 items-center justify-center gap-2 rounded-[14px] px-3 text-[14px] font-bold leading-[17.85px] ${cfg.cellClass}`}
                      >
                        <Image
                          src={cfg.icon}
                          alt=""
                          width={18}
                          height={18}
                          unoptimized
                          className="size-[18px] shrink-0"
                        />
                        <span>{cell}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-12 flex flex-wrap items-center gap-7 lg:mt-16">
            {(["Available", "Partial", "Not eligible", "N/A"] as const).map(
              (key) => {
                const cfg = STATUS_CONFIG[key];
                return (
                  <div key={key} className="flex items-center gap-2">
                    <span
                      className={`size-[18px] rounded-[5px] ${cfg.swatchClass}`}
                    />
                    <span className="text-[14px] font-semibold leading-[17.85px] text-[#07282C]">
                      {cfg.legendLabel}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
