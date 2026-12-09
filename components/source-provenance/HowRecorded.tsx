import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    num: "01",
    icon: "/images/source-provenance/icons/step-observe.svg",
    title: "Observe",
    description: "Record what was seen, when, and in what scope.",
  },
  {
    num: "02",
    icon: "/images/source-provenance/icons/step-attribute.svg",
    title: "Attribute",
    description: "Name the source family, origin and rights basis.",
  },
  {
    num: "03",
    icon: "/images/source-provenance/icons/step-transform.svg",
    title: "Transform",
    description: "Label each step from observation to derived statement.",
  },
  {
    num: "04",
    icon: "/images/source-provenance/icons/step-review.svg",
    title: "Review",
    description: "Check rights, accuracy and right-to-show before publishing.",
  },
  {
    num: "05",
    icon: "/images/source-provenance/icons/step-disclose.svg",
    title: "Disclose",
    description: "Publish a public-safe lineage with its limits attached.",
  },
];

/** Section 03 — How provenance is recorded */
export default function HowRecorded() {
  return (
    <section
      id="how-provenance-works"
      className="w-full bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">How provenance is recorded</span>
            </p>
            <SplitText
              as="h2"
              text="Observe, attribute, transform, review, disclose"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-4xl lg:whitespace-nowrap lg:text-[36px] xl:text-[44px] min-[1400px]:text-5xl min-[1400px]:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[770px] text-lg leading-7 text-[#BFE0DC] sm:text-[20px] sm:leading-[32px]">
              A consistent chain from a raw observation to a public-safe
              statement — each step recorded so it can be understood later.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[54px] lg:grid-cols-5">
          {STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 70}>
              <article className="relative flex h-full min-h-[191px] flex-col rounded-[18px] border border-white/[0.13] bg-white/[0.05] p-[23px]">
                <span className="absolute right-4 top-[18px] text-[13px] font-bold leading-[20.8px] text-[#5E8A86]">
                  {step.num}
                </span>

                <span className="flex size-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#00C8B8]/[0.16]">
                  <Image
                    src={step.icon}
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5"
                  />
                </span>

                <h3 className="mt-4 text-[16px] font-bold leading-[17.28px] tracking-[-0.018em] text-white">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-[21.6px] text-[#BFE0DC]">
                  {step.description}
                </p>

                {idx < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 top-1/2 hidden h-0.5 w-3.5 -translate-y-1/2 bg-white/20 lg:block"
                  />
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
