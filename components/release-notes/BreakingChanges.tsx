import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/release-notes/";
const ICON = "/images/release-notes/icons/";

const MIGRATION_STEPS = [
  "Read the migration guide.",
  "Update your client and test in staging.",
  "Switch before 31 Mar 2027.",
] as const;

export default function BreakingChanges() {
  return (
    <section className="w-full bg-white px-3 py-12">
      <div className="mx-auto max-w-[1344px] rounded-[28px] bg-[#F4F8F8] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[476px_1fr] lg:gap-14">
          <div className="flex min-w-0 flex-col gap-4">
            <Reveal>
              <p className="text-[14px] font-bold text-[#0A6B66]">
                / Breaking changes
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="If you need to act, we say so first"
              className={H2}
            />
            <Reveal delay={0.08}>
              <p className="text-[17px] leading-[1.65] text-[#51696B]">
                A breaking change opens with a plain warning, then shows before
                and after, the deadline and tested migration steps.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="relative mt-4 h-[230px] overflow-hidden rounded-[18px] sm:h-[268px]">
                <Image
                  src={`${IMG}breaking-changes.webp`}
                  alt="Developer reviewing breaking change migration steps"
                  fill
                  sizes="(max-width: 1024px) 100vw, 476px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0">
            <article className="flex flex-col gap-4 rounded-[22px] border border-[#E3ECEC] bg-white p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-bold tracking-[0.12em] text-[#51696B]">
                  SAMPLE-BREAKING-001 · ILLUSTRATIVE
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFEF] px-3 py-1.5 text-[13px] font-bold text-[#10535A]">
                  <Image
                    src={`${ICON}label-changed.svg`}
                    alt=""
                    width={14}
                    height={14}
                    unoptimized
                  />
                  <span>Changed</span>
                </span>
              </div>

              <div className="flex items-start gap-2.5 rounded-[12px] border border-[#F2C9B5] bg-[#FCEDE4] px-[17px] py-[15px] text-[15px] text-[#5C2408]">
                <Image
                  src={`${ICON}breaking-warning.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="mt-0.5 size-[18px] shrink-0"
                />
                <p>
                  <strong className="font-bold">
                    Action required by 31 Mar 2027.
                  </strong>{" "}
                  Affects API clients on v1.0–v1.4.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 rounded-[12px] bg-[#0E3A3F] p-3.5">
                  <span className="text-[12px] font-bold text-[#7FA3A5]">
                    BEFORE
                  </span>
                  <pre className="overflow-x-auto font-mono text-[13px] text-[#C9DADB]">
                    &quot;date&quot;: &quot;09/12/2026&quot;
                  </pre>
                </div>
                <div className="flex flex-col gap-1.5 rounded-[12px] bg-[#0E3A3F] p-3.5">
                  <span className="text-[12px] font-bold text-[#00C8B8]">
                    AFTER
                  </span>
                  <pre className="overflow-x-auto font-mono text-[13px] text-[#C9DADB]">
                    &quot;date&quot;: &quot;2026-12-09T00:00:00Z&quot;
                  </pre>
                </div>
              </div>

              <ol className="list-decimal space-y-2 pl-5 text-[15px] text-[#0C2E30]">
                {MIGRATION_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>

              <p className="text-[13px] text-[#51696B]">
                Specimen only. No real ZoiQuest API change is described.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
