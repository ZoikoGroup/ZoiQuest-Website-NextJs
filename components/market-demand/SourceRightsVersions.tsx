import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const SOURCE_LEDGER_ROWS = [
  "Source family",
  "Rights and reuse",
  "Captured and published",
] as const;

export default function SourceRightsVersions() {
  return (
    <section className="bg-white pb-20 pt-4 lg:pb-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <div className="text-[13px] font-bold tracking-[0.04em] text-[#0A766F]">
                <span className="text-[#00C8B8]">/</span> Source, rights and
                versions
              </div>
            </Reveal>
            <SplitText
              as="h2"
              text="Where it came from, what may be reused, what changed"
              className={`mt-3 ${H2}`}
            />
            <Reveal delay={0.08}>
              <p className="mt-5 text-[16px] leading-[1.6] text-[#4A5F62] sm:text-[17px]">
                Provenance is rights-cleared text only. A method change is
                logged so a pipeline change is never read as growth.
              </p>
            </Reveal>
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="rounded-[24px] border border-[#DCE8E8] bg-white p-6">
                <h3 className="mb-2 text-[16px] font-bold leading-[1.35] text-[#07282C]">
                  Source ledger
                </h3>
                {SOURCE_LEDGER_ROWS.map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-3.5 border-b border-dashed border-[#DCE8E8] py-[11px] last:border-b-0"
                  >
                    <span className="w-[170px] shrink-0 text-[15px] font-semibold leading-[1.4] text-[#07282C]">
                      {label}
                    </span>
                    <span className="h-[9px] flex-1 rounded-[5px] bg-[#CFE0E0]" />
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex flex-col gap-1.5 rounded-[24px] border border-[#DCE8E8] bg-white p-6">
                <h3 className="mb-1 text-[16px] font-bold leading-[1.35] text-[#07282C]">
                  Method version log
                </h3>
                <div className="flex items-center gap-3.5 rounded-[14px] bg-[#E0F4F1] px-4 py-3">
                  <span className="text-[16px] font-bold text-[#10535A]">
                    v[n]
                  </span>
                  <span className="text-[14.5px] font-medium text-[#07282C]">
                    Current
                  </span>
                </div>
                <div className="flex items-center gap-3.5 rounded-[14px] bg-[#FBF3DF]/90 px-4 py-3">
                  <span className="text-[16px] font-bold text-[#10535A]">
                    v[n-1]
                  </span>
                  <span className="text-[14.5px] font-medium text-[#07282C]">
                    Restated · notice shown
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
