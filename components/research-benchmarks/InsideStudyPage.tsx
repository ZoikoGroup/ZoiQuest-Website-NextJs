import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";

const LAYOUT_ROWS = [
  {
    key: "Method",
    value: "Prompts, providers, locales, schedule and matching rules.",
  },
  {
    key: "Key takeaway",
    value: "One sentence, in text, never only in a chart.",
  },
  {
    key: "Chart + table",
    value: "Every chart has the exact numbers beside it.",
  },
  {
    key: "Limits",
    value: '"These prompts don\'t represent all searches."',
  },
  {
    key: "Cite & corrections",
    value: "How to cite it, and its full revision history.",
  },
] as const;

export default function InsideStudyPage() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[498px_1fr] lg:gap-16">
          <div className="flex flex-col">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Inside a study page
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="The method comes before the number" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                Every study page follows the same order, so the method and
                limits are always read alongside the result.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="relative mt-8 h-[280px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src={`${IMG}study-example.webp`}
                  alt="Study layout showing structured method notes above metrics"
                  fill
                  sizes="(max-width: 1024px) 100vw, 498px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <article className="rounded-[22px] border border-[#DCE8E8] bg-white p-7 shadow-[0_24px_60px_rgba(7,40,44,0.08)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#4C6669]">
                  B05 · STUDY PAGE LAYOUT
                </span>
                <span className="rounded-full bg-[#FDF4E7] px-3 py-1 text-xs font-bold uppercase tracking-[0.04em] text-[#8A3A12]">
                  SPECIMEN · NO DATA
                </span>
              </div>

              <h3 className="mt-4 text-[22px] font-bold leading-[1.3] text-[#0C2E30]">
                How often do AI answers cite their sources?
              </h3>

              <dl className="mt-6 divide-y divide-[#E3ECEC] border-t border-[#E3ECEC]">
                {LAYOUT_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-[140px_1fr] sm:gap-6"
                  >
                    <dt className="text-sm font-bold text-[#0A6B66]">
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
