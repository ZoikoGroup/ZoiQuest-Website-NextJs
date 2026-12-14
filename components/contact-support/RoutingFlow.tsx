import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/contact-support/";
const ICON = "/images/contact-support/icons/";

const STEPS = [
  {
    number: "01",
    title: "Pick the issue",
    description: "In plain words, from the list.",
    icon: "step-pick.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Check eligibility",
    description: "Your role, region and account.",
    icon: "step-eligibility.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "See verified routes",
    description: "Only channels with an owner.",
    icon: "step-routes.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Send a request",
    description: "Only the minimum details.",
    icon: "step-send.svg",
    highlighted: false,
  },
  {
    number: "05",
    title: "Real receipt",
    description: "A case reference from the system.",
    icon: "step-receipt.svg",
    highlighted: true,
  },
] as const;

export default function RoutingFlow() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
          <div className="max-w-[638px]">
            <Reveal>
              <p className="text-[14px] font-bold text-[#00C8B8]">
                / How routing works
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text="The right team, the first time"
              className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
            />
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[480px] text-[17px] leading-[1.65] text-[#B7CCCD]">
              We check the channel is real before showing it. A request only
              counts as received when the support system confirms it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 xl:grid-cols-[minmax(0,879px)_1fr] xl:gap-12">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <Reveal key={step.number} delay={0.05 * i}>
                <div
                  className={`flex h-full min-h-[144px] flex-col justify-between rounded-[16px] border p-[23px] ${
                    step.highlighted
                      ? "border-[#10535A] bg-[#10535A]"
                      : "border-[#1E4448] bg-[#133236]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-[12px] ${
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
                      className={`text-[14px] font-bold ${
                        step.highlighted ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-[19px] font-bold leading-[1.3] text-white">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-0.5 text-[15px] leading-[1.5] ${
                        step.highlighted ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.18}>
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-[20px] border border-[#1E4448] bg-[#133236]">
              <Image
                src={`${IMG}routing-flow.webp`}
                alt="Support routing from issue selection to confirmed case receipt"
                fill
                sizes="(max-width: 1280px) 100vw, 320px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
