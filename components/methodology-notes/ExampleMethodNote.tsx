import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";

const SPECIMEN_ROWS = [
  {
    key: "Question",
    value:
      "What do clicks and impressions mean for one property, search type and period?",
  },
  {
    key: "Sample",
    value: "[PROPERTY] · [SEARCH TYPE] · [DATES] · [COUNTRY / DEVICE]",
  },
  {
    key: "Metric",
    value:
      "Clicks, impressions, CTR and position as Google defines them. A click isn't a session.",
  },
  {
    key: "Exclusions",
    value: "Anonymized queries, filtering and export limits.",
  },
  {
    key: "Uncertainty",
    value: "Coverage gaps explained. No made-up confidence interval.",
  },
] as const;

export default function ExampleMethodNote() {
  return (
    <section className="w-full bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[498px_1fr] lg:gap-14">
          <div className="flex flex-col">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Example method note
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Precise about what a metric is" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                Using the provider&apos;s own definitions, and saying where data
                is filtered or limited, stops numbers from being read as
                something they&apos;re not.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="relative mt-8 h-[280px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src={`${IMG}example-note.webp`}
                  alt="Specimen layout illustrating Search Console performance metrics documentation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 498px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <article className="rounded-[22px] border border-[#DCE6E6] bg-white p-6 shadow-[0_12px_36px_rgba(7,40,44,0.06)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#51696B]">
                  M01 · METHOD NOTE · v[X.Y]
                </span>
                <span className="rounded-full bg-[#FCEDE4] px-3 py-1 text-xs font-bold uppercase tracking-[0.04em] text-[#8A3A12]">
                  SPECIMEN · NOT A REAL STUDY
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-bold leading-[1.25] text-[#0C2E30]">
                Search Console performance metrics
              </h3>

              <dl className="mt-6 divide-y divide-[#E3ECEC] border-t border-[#E3ECEC]">
                {SPECIMEN_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[120px_1fr] sm:gap-6"
                  >
                    <dt className="text-sm font-bold text-[#0C2E30]">
                      {row.key}
                    </dt>
                    <dd className="text-sm leading-[1.6] text-[#4C6669]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
