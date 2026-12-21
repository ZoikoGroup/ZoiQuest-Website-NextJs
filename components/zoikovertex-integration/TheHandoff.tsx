import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/zoikovertex-integration/icons/";

const HANDOFF_STEPS = [
  {
    number: "01",
    title: "Observe",
    description: "ZoiQuest records evidence with its limits.",
    icon: "step-observe.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Propose",
    description: "A specific change is drafted.",
    icon: "step-propose.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "Verify",
    description: "ZoikoVertex checks its own permissions.",
    icon: "step-verify.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Review",
    description: "A person approves the exact version.",
    icon: "step-review.svg",
    highlighted: false,
  },
  {
    number: "05",
    title: "Execute",
    description: "ZoikoVertex attempts the change.",
    icon: "step-execute.svg",
    highlighted: false,
  },
  {
    number: "06",
    title: "Reconcile",
    description: "What actually happened is recorded.",
    icon: "step-reconcile.svg",
    highlighted: true,
  },
] as const;

export default function TheHandoff() {
  return (
    <section
      id="handoff"
      className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_523px] lg:gap-12">
          <div>
            <Reveal>
              <p className="text-sm font-bold leading-[22.4px] text-[#00C8B8]">
                / The handoff
              </p>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]">
              <SplitText text="Six steps, each one a separate decision" />
            </h2>
          </div>

          <Reveal delay={120}>
            <p className="text-base leading-[1.6] text-[#C9DADB]">
              An insight never becomes an action by itself. Every step has its
              own check, and any step can stop the process.
            </p>
          </Reveal>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {HANDOFF_STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 55}>
              <li
                className={`flex h-full flex-col rounded-[16px] border p-[22px] ${
                  step.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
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
