import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PROVIDERS = ["Provider A", "Provider B", "Provider C"] as const;

export default function AccessibleCharts() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_530px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#00C8B8]">
                / Accessible charts
              </p>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]">
              <SplitText text="Every chart comes with its numbers" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#C9DADB]">
              A chart always has a written takeaway and an exact data table, so
              no one has to read values off a picture.
            </p>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.18fr_1fr]">
            <article className="flex flex-col rounded-[20px] border border-[#1E4448] bg-[#0B353A] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-white">
                  Citation incidence by provider
                </h3>
                <span className="rounded-full bg-[#EFA070]/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.04em] text-[#EFA070]">
                  ILLUSTRATIVE · NO DATA
                </span>
              </div>

              <div className="mt-5 flex h-[201px] items-end gap-7 border-b border-l border-[#1E4448] px-6 pb-0">
                {PROVIDERS.map((name) => (
                  <div
                    key={name}
                    aria-label={`${name} placeholder bar`}
                    className="h-[122px] flex-1 rounded-t-[8px] border-2 border-b-0 border-dashed border-[#346C73]"
                  />
                ))}
              </div>

              <div className="mt-3 grid grid-cols-3 px-6 text-center text-xs text-[#7A9C9F]">
                {PROVIDERS.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </div>

              <p className="mt-5 text-sm leading-[1.5]">
                <span className="font-bold text-[#00C8B8]">Takeaway: </span>
                <span className="text-[#C9DADB]">
                  [ONE-SENTENCE FINDING, ONLY AFTER REVIEW]
                </span>
              </p>
            </article>

            <article className="flex flex-col justify-between rounded-[20px] border border-[#1E4448] bg-[#093236] p-6">
              <div>
                <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-3 pb-3 text-[11px] font-bold uppercase tracking-[0.06em] text-[#7A9C9F]">
                  <span>PROVIDER</span>
                  <span>VALID N</span>
                  <span>CITED</span>
                  <span>95% CI</span>
                </div>

                <div className="divide-y divide-[#1E4448] border-t border-[#1E4448]">
                  {PROVIDERS.map((name) => (
                    <div
                      key={name}
                      className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-3 py-4 text-sm"
                    >
                      <span className="font-semibold text-white">{name}</span>
                      <span className="font-mono text-[#B4CACD]">[n]</span>
                      <span className="font-mono text-[#B4CACD]">[%]</span>
                      <span className="font-mono text-[#B4CACD]">[CI]</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-[#1E4448] pt-4 text-xs leading-[1.6] text-[#7A9C9F]">
                Values appear only after collection and review. Missing data is
                shown as &ldquo;not observed&rdquo;, never as zero.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
