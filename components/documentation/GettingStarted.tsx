import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/documentation/icons/";

const STEPS = [
  {
    number: "01",
    title: "Understand the scope",
    description: "What ZoiQuest measures, and what it doesn't.",
    icon: "step-scope.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Check your access",
    description: "Your role, plan and region decide what you can see.",
    icon: "step-access.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "Follow one task",
    description: "Numbered, read-only steps with no side effects.",
    icon: "step-task.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Check the result",
    description: "Know what success looks like, and what to do if it fails.",
    icon: "step-result.svg",
    highlighted: true,
  },
] as const;

export default function GettingStarted() {
  return (
    <section
      id="getting-started"
      className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[580px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / Getting started
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="Four steps to your first result"
              className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[440px] text-[16px] leading-[1.6] text-[#B7CCCD]">
              The intended pathway for a first-time reader. Each step will link
              to a verified guide once it&apos;s published.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={0.05 * i}>
              <div
                className={`flex h-full flex-col justify-between rounded-[22px] border p-7 ${
                  step.highlighted
                    ? "border-[#1B6E77] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-[14px] font-bold tracking-[0.06em] ${
                        step.highlighted ? "text-[#B7E4DF]" : "text-[#00C8B8]"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        step.highlighted ? "bg-white/12" : "bg-[#1B454A]"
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
                  </div>
                  <h3 className="mt-6 text-[20px] font-bold leading-[1.3] text-white">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[15px] leading-[1.6] ${
                      step.highlighted ? "text-[#D9EFED]" : "text-[#B7CCCD]"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
