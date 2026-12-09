import { SectionHeader } from "@/components/ai-visibility/parts";
import { Reveal } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const LEDGER_ROWS = [
  "Start and end",
  "Cadence and timezone",
  "Source unit",
] as const;

export default function PeriodAndUnits() {
  return (
    <section className="bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Period and units"
          title="An index is not a volume"
          intro="Dates, cadence and unit sit beside every figure. A relative index around a baseline never stands in for absolute counts."
          titleClassName={H2}
          center
        />

        <Reveal delay={0.1}>
          <div className="mt-14 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_48px_1fr_1.2fr]">
            <div className="flex min-h-[234px] flex-col justify-between gap-3.5 rounded-[24px] border border-[#DCE8E8] bg-white p-6">
              <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0A766F]">
                RELATIVE INDEX
              </div>
              <div className="flex h-[96px] items-end gap-2">
                <span className="h-[48px] flex-1 rounded-t-[8px] bg-[#00C8B8]" />
                <span className="h-[60px] flex-1 rounded-t-[8px] bg-[#00C8B8]" />
                <span className="h-[72px] flex-1 rounded-t-[8px] bg-[#00C8B8]" />
              </div>
              <p className="text-[15px] font-bold leading-[1.4] text-[#07282C]">
                Around a declared baseline
              </p>
            </div>

            <div
              aria-hidden="true"
              className="flex items-center justify-center self-center py-2 text-[36px] font-bold leading-none text-[#0A766F]"
            >
              ≠
            </div>

            <div className="flex min-h-[234px] flex-col justify-between gap-3.5 rounded-[24px] border border-[#DCE8E8] bg-white p-6">
              <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0A766F]">
                ABSOLUTE VOLUME
              </div>
              <div className="flex h-[96px] items-end gap-2">
                <span className="h-[36px] flex-1 rounded-t-[8px] bg-[#8AA6F2]" />
                <span className="h-[96px] flex-1 rounded-t-[8px] bg-[#8AA6F2]" />
                <span className="h-[66px] flex-1 rounded-t-[8px] bg-[#8AA6F2]" />
              </div>
              <p className="text-[15px] font-bold leading-[1.4] text-[#07282C]">
                Needs separately validated measurement
              </p>
            </div>

            <div className="flex flex-col gap-1.5 rounded-[24px] bg-[#07282C] px-6 pb-10 pt-6">
              <h3 className="mb-2 text-[16px] font-bold leading-[1.35] text-white">
                Date and unit ledger
              </h3>
              {LEDGER_ROWS.map((label) => (
                <div
                  key={label}
                  className="flex items-center gap-3.5 border-b border-dashed border-white/20 py-[11px] last:border-b-0"
                >
                  <span className="w-[170px] shrink-0 text-[15px] font-semibold leading-[1.4] text-white">
                    {label}
                  </span>
                  <span className="h-[9px] flex-1 rounded-[5px] bg-[#2C4A4E]" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
