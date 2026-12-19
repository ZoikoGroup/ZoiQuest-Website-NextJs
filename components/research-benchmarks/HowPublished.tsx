import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/research-benchmarks/icons/";

const STEPS = [
  {
    number: "01",
    title: "Pre-registered",
    description: "Question and method fixed first.",
    icon: "step-preregistered.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Collected",
    description: "Only from sources we have rights to.",
    icon: "step-collected.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "Peer reviewed",
    description: "By an independent statistician.",
    icon: "step-reviewed.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Published",
    description: "With version, owner and license.",
    icon: "step-published.svg",
    highlighted: false,
  },
  {
    number: "05",
    title: "Corrected openly",
    description: "Or withdrawn, with a notice.",
    icon: "step-corrected.svg",
    highlighted: true,
  },
] as const;

export default function HowPublished() {
  return (
    <section
      id="how-published"
      className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#00C8B8]">
              / How a study is published
            </p>
          </Reveal>
          <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]">
            <SplitText text="Planned in advance, reviewed independently" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#C9DADB]">
              Studies are designed before data is collected, so results
              can&apos;t be shaped after the fact.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 60}>
              <li
                className={`flex h-full flex-col rounded-[16px] border p-6 ${
                  step.highlighted
                    ? "border-[#17727B] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-[12px] ${
                      step.highlighted ? "bg-white/14" : "bg-[#1B4A4F]"
                    }`}
                  >
                    <Image
                      src={`${ICON}${step.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className={`text-xs font-bold tracking-[0.06em] ${
                      step.highlighted ? "text-[#C5EAEF]" : "text-[#7A9C9F]"
                    }`}
                  >
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-[1.55] ${
                    step.highlighted ? "text-[#DCE6E7]" : "text-[#B4CACD]"
                  }`}
                >
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
