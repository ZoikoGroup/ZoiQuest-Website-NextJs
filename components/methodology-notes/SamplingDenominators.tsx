import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";

const FUNNEL_STEPS = [
  { label: "All [UNITS] in the source", indentClass: "pl-0" },
  { label: "Within period and scope", indentClass: "sm:pl-6" },
  { label: "After stated exclusions", indentClass: "sm:pl-12" },
  { label: "With usable values", indentClass: "sm:pl-[72px]" },
] as const;

export default function SamplingDenominators() {
  return (
    <section className="w-full bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_508px] lg:gap-14">
          <div className="max-w-[668px]">
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
                / Sampling &amp; denominators
              </p>
            </Reveal>
            <h2 className={`${H2} mt-3`}>
              <SplitText text="Every percentage shows what it's out of" />
            </h2>
            <Reveal delay={120}>
              <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
                Each method shows how the starting set narrows to the cases
                actually analysed. A convenience sample is labelled as one, and
                never called representative.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 flex flex-col gap-3">
                {FUNNEL_STEPS.map((step) => (
                  <div key={step.label} className={step.indentClass}>
                    <div className="flex items-center justify-between gap-4 rounded-[12px] bg-[#F4F8F8] px-[18px] py-3.5">
                      <span className="text-sm font-medium text-[#0C2E30]">
                        {step.label}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#0A6B66]">
                        [N]
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-[1.5] text-[#51696B]">
                Layout example. Counts appear only in a published method note.
              </p>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="relative h-[380px] w-full overflow-hidden rounded-[20px] sm:h-[508px]">
              <Image
                src={`${IMG}sampling-visual.webp`}
                alt="Visual diagram representing cohort filtering and denominator scope"
                fill
                sizes="(max-width: 1024px) 100vw, 508px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
