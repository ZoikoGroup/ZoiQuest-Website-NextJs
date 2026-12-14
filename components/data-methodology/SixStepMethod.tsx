import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    num: "01",
    image: "/images/data-methodology/step-collect.png",
    title: "Collect",
    description: "A stated method and schedule, over permitted data only.",
  },
  {
    num: "02",
    image: "/images/data-methodology/step-qualify.png",
    title: "Qualify",
    description: "Remove duplicates, parse errors and rights-based exclusions.",
  },
  {
    num: "03",
    image: "/images/data-methodology/step-validate.png",
    title: "Validate",
    description: "Check schema, bias and sample sufficiency.",
  },
  {
    num: "04",
    image: "/images/data-methodology/step-normalise.png",
    title: "Normalise",
    description:
      "The original record is kept. Entity and metric changes are versioned.",
  },
  {
    num: "05",
    image: "/images/data-methodology/step-interpret.png",
    title: "Interpret",
    description: "Define the metric, the denominator and the uncertainty.",
  },
  {
    num: "06",
    image: "/images/data-methodology/step-publish.png",
    title: "Publish",
    description: "Only after review, with the version and date shown.",
  },
];

/** Section 05 — Six-step method (Collect, qualify, validate, normalise, interpret, publish) */
export default function SixStepMethod() {
  return (
    <section id="method" className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / The six-step method
              </p>
              <SplitText
                as="h2"
                lines={[
                  "Collect, qualify, validate,",
                  "normalise, interpret,",
                  "publish",
                ]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Records can be rejected at any stage. Rejections are kept
                visible, not hidden.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 65}>
              <article className="flex h-full min-h-[347px] flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[398/210] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 inline-flex h-[30px] items-center rounded-full bg-white px-3.5 text-[14px] font-bold leading-[17.85px] text-[#07282C]">
                    {step.num}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[24px] font-bold leading-[31.2px] tracking-[-0.01em] text-[#07282C]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-[#4A5F62]">
                    {step.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
