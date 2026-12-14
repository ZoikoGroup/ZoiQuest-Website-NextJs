import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROWS = [
  {
    statement: "“Observed [n] sampled mentions in a defined period”",
    permitted: "A sampled count, if the period and entities are defined.",
    forbidden: "“[n]% share of all AI answers”.",
  },
  {
    statement: "“Search impressions changed”",
    permitted: "Provider-defined impressions, from a comparable source.",
    forbidden: "“Traffic and revenue improved”.",
  },
  {
    statement: "“No citation observed in tested prompts”",
    permitted: "A zero in an eligible, documented sample.",
    forbidden: "“The brand is never cited by this system”.",
  },
  {
    statement: "“No supported collection for this market”",
    permitted: "No measurement. Coverage unknown.",
    forbidden: "A zero score or “worst market”.",
  },
  {
    statement: "“Classification confidence low”",
    permitted: "A qualified model note, with a reviewer path.",
    forbidden: "Guaranteed sentiment or a legal conclusion.",
  },
];

/** Section 10 — Reading a statement (What a sentence may mean, and the leap it must not make) */
export default function ReadingStatement() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Reading a statement
            </p>
            <SplitText
              as="h2"
              lines={[
                "What a sentence may mean, and the leap it must not",
                "make",
              ]}
              className="mt-[15px] max-w-[1160px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[40px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
            />
            <p className="mt-4 text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Specimen statements only. They are not measurements.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 flex flex-col gap-2.5 lg:mt-16">
            <div className="hidden grid-cols-[408fr_371fr_371fr] items-center gap-5 rounded-[18px] border border-[#07282C] bg-[#07282C] px-6 py-[18px] text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.08em] text-white lg:grid">
              <span>Specimen statement</span>
              <span>Permitted reading</span>
              <span>Forbidden leap</span>
            </div>

            {ROWS.map((row) => (
              <div
                key={row.statement}
                className="grid grid-cols-1 items-start gap-4 rounded-[18px] border border-[#DCE8E8] bg-white px-6 py-[19px] lg:grid-cols-[408fr_371fr_371fr] lg:gap-5"
              >
                <div>
                  <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.06em] text-[#4A5F62] lg:hidden">
                    Specimen statement
                  </span>
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {row.statement}
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <Image
                    src="/images/data-methodology/icons/statement-check.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="mt-0.5 size-[22px] shrink-0"
                  />
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {row.permitted}
                  </p>
                </div>

                <div className="flex items-start gap-2.5">
                  <Image
                    src="/images/data-methodology/icons/statement-cross.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="mt-0.5 size-[22px] shrink-0"
                  />
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {row.forbidden}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="relative mt-8 aspect-[1240/280] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] lg:mt-16">
            <Image
              src="/images/data-methodology/statement-analyst.png"
              alt="Analyst reading a report"
              fill
              sizes="(min-width: 1400px) 1240px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
