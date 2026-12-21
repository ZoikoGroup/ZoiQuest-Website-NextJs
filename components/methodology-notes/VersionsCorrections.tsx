import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/methodology-notes/icons/";

const GUARANTEES = [
  {
    icon: "check-immutable.svg",
    text: "Published versions can't be edited in place",
  },
  {
    icon: "check-linked.svg",
    text: "Studies link to the exact method version they used",
  },
] as const;

const CHANGELOG = [
  {
    version: "v1.1",
    description:
      "Clarified exclusion rule for anonymized queries. Result unchanged.",
    date: "08/12/2026",
  },
  {
    version: "v1.0",
    description: "First published with study BIDK5206.",
    date: "12/12/2026",
  },
] as const;

export default function VersionsCorrections() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[518px_1fr] lg:gap-14">
          <div className="flex flex-col">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Versions &amp; corrections
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Old versions never disappear" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                Each published version stays readable at its own link.
                Significant changes are logged with what changed, why and
                whether results moved.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <ul className="mt-7 flex flex-col gap-3.5">
                {GUARANTEES.map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-medium text-[#0C2E30]">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <article className="rounded-[22px] border border-[#DCE6E6] bg-white p-6 sm:px-7 sm:py-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF3F3] pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#4C6669]">
                  CHANGE LOG · SPECIMEN
                </span>
                <span className="rounded-full bg-[#FCEDE4] px-3 py-1 text-xs font-bold uppercase tracking-[0.04em] text-[#8A3A12]">
                  ILLUSTRATIVE
                </span>
              </div>

              <div className="divide-y divide-[#EDF3F3]">
                {CHANGELOG.map((entry) => (
                  <div
                    key={entry.version}
                    className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-[72px_1fr_auto] sm:items-center sm:gap-5"
                  >
                    <span className="font-mono text-sm font-bold text-[#0C2E30]">
                      {entry.version}
                    </span>
                    <p className="text-sm leading-[1.55] text-[#4C6669]">
                      {entry.description}
                    </p>
                    <span className="text-xs font-medium text-[#51696B] sm:text-right">
                      {entry.date}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
