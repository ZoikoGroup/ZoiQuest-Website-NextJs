import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    icon: "/images/quality-limitations/icons/step-purpose.svg",
    title: "01. Purpose",
    description: "State what the measurement is meant to support.",
  },
  {
    icon: "/images/quality-limitations/icons/step-source.svg",
    title: "02. Source",
    description: "Confirm the source family, method and version.",
  },
  {
    icon: "/images/quality-limitations/icons/step-dimensions.svg",
    title: "03. Dimensions",
    description: "Judge each quality dimension separately.",
  },
  {
    icon: "/images/quality-limitations/icons/step-limits.svg",
    title: "04. Limits",
    description: "Name the known limitations and what wasn’t assessed.",
  },
  {
    icon: "/images/quality-limitations/icons/step-disclose.svg",
    title: "05. Disclose",
    description: "Publish the quality picture alongside the number.",
  },
];

/** Section 03 — How quality is assessed (From purpose to disclosure) */
export default function AssessedSteps() {
  return (
    <section id="how-assessed" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">How quality is assessed</span>
            </p>
            <SplitText
              as="h2"
              text="From purpose to disclosure"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[770px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A consistent way to judge whether an observation is fit for use —
              ending in a plain statement of its boundaries.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-6 hidden h-0.5 bg-[#DCE8E8] lg:block"
          />

          {STEPS.map((step, idx) => (
            <Reveal key={step.title} delay={idx * 65}>
              <div className="relative flex flex-col items-center px-3.5 text-center">
                <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-[#10535A]">
                  <Image
                    src={step.icon}
                    alt=""
                    width={21}
                    height={21}
                    unoptimized
                    className="size-[21px]"
                  />
                </span>
                <h3 className="mt-3 text-[16px] font-bold leading-[17.28px] tracking-[-0.018em] text-[#0C2E30]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[230px] text-[13.5px] leading-[20.25px] text-[#51696B]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
