import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/product-walkthroughs/icons/";

const STAGES = [
  {
    number: "01",
    title: "Script written",
    description: "For one specific task.",
    icon: "pub-script.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Product review",
    description: "An expert confirms each claim.",
    icon: "pub-review.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "Sample data",
    description: "Synthetic and clearly labelled.",
    icon: "pub-sample.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Accessibility",
    description: "Keyboard, captions, text version.",
    icon: "pub-acc.svg",
    highlighted: false,
  },
  {
    number: "05",
    title: "Re-verified",
    description: "With every product release.",
    icon: "pub-reverified.svg",
    highlighted: true,
  },
] as const;

export default function PublishingWorkflow() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#00C8B8]">
              / How walkthroughs are published
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Checked against the real product"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[28px] text-[#B7CCCD]">
              When the product changes, walkthroughs are re-checked and updated
              or withdrawn.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((stage, i) => (
            <Reveal key={stage.number} delay={0.05 * i}>
              <div
                className={`flex h-full min-h-[185px] flex-col justify-between rounded-[16px] border p-[23px] ${
                  stage.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-[12px] ${
                      stage.highlighted ? "bg-white/14" : "bg-[#1B4A4F]"
                    }`}
                  >
                    <Image
                      src={`${ICON}${stage.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className={`text-[14px] font-bold ${
                      stage.highlighted ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                    }`}
                  >
                    {stage.number}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-[19px] font-bold leading-[1.3] text-white">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-1 text-[15px] leading-[1.5] ${
                      stage.highlighted ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                    }`}
                  >
                    {stage.description}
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
