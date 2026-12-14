import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROWS = [
  {
    name: "Observed activity",
    description: "Eligible queries, referrals or comparable events.",
    evidence: "A named licensed source, sample, unit and timestamps",
    limit: "Not automatically all demand or transactions",
    dashed: false,
  },
  {
    name: "Relative interest index",
    description: "A series normalised to a declared baseline.",
    evidence: "Formula, source and baseline reference",
    limit: "An index is not absolute search volume",
    dashed: false,
  },
  {
    name: "Modelled estimate",
    description: "Estimated interest from observed inputs.",
    evidence: "Model version, validation and uncertainty",
    limit: "Never labelled as an observed count",
    dashed: false,
  },
  {
    name: "Forecast scenario",
    description: "A conditional future signal.",
    evidence: "Validated model, back-tests and horizon",
    limit: "Never guaranteed. Withheld without evidence",
    dashed: false,
  },
  {
    name: "Commerce or market size",
    description: "Would need lawful sales and addressable-market data.",
    evidence: "A separate economic model and rights",
    limit: "Excluded. Not inferred from searches",
    dashed: true,
  },
];

/** Section 4 — Sources and signal classes (What a figure would be, and what it needs to be) */
export default function SourcesAndClasses() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / Sources and signal classes
              </p>
              <SplitText
                as="h2"
                text="What a figure would be, and what it needs to be"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>
            <p className="max-w-[520px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] lg:flex-1">
              Conceptual only. No working source or coverage is claimed.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col gap-2.5 lg:mt-16">
          {ROWS.map((row, i) => (
            <Reveal key={row.name} delay={i * 60}>
              <div
                className={`grid grid-cols-1 gap-4 rounded-[18px] border border-[#DCE8E8] px-6 py-[18px] lg:grid-cols-[200px_1fr_1fr_1fr] lg:items-start lg:gap-5 ${
                  row.dashed ? "border-dashed bg-transparent" : "bg-white"
                }`}
              >
                <h3 className="text-[17px] font-bold leading-6 text-[#07282C]">
                  {row.name}
                </h3>
                <p className="text-[15px] leading-6 text-[#4A5F62]">
                  {row.description}
                </p>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-bold uppercase leading-[17.6px] tracking-[0.08em] text-[#0A766F]">
                    Evidence
                  </span>
                  <span className="text-[15px] leading-6 text-[#4A5F62]">
                    {row.evidence}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] font-bold uppercase leading-[17.6px] tracking-[0.08em] text-[#B0463F]">
                    Limit
                  </span>
                  <span className="text-[15px] leading-6 text-[#4A5F62]">
                    {row.limit}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
