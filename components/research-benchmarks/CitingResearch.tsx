import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";
const ICON = "/images/research-benchmarks/icons/";

export default function CitingResearch() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[528px_1fr] lg:gap-16">
          <Reveal delay={100}>
            <div className="relative h-[340px] w-full overflow-hidden rounded-[20px] sm:h-[422px]">
              <Image
                src={`${IMG}citing-visual.webp`}
                alt="Reference citation guidelines and versioned publication link visual"
                fill
                sizes="(max-width: 1024px) 100vw, 528px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="max-w-[648px]">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Citing our research
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Cite the version you read" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                Each study has a fixed version and link, so a citation always
                points to the exact numbers you used, even after a correction.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-7 rounded-[16px] border border-[#DCE8E8] bg-white p-[21px]">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#4C6669]">
                  CITATION FORMAT · EXAMPLE
                </p>
                <p className="mt-2.5 font-mono text-sm leading-[1.6] text-[#0C2E30]">
                  ZoiQuest Research. ([YEAR]). [Study title] (Version [X.Y]).
                  [STUDY URL].
                  <br />
                  Accessed [DATE].
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <Image
                  src={`${ICON}cite-info.svg`}
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#4C6669]">
                  Reuse terms are stated on each study. No data may be reused
                  before its license is published.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
