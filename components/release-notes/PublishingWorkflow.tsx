import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/release-notes/icons/";

const STEPS = [
  {
    num: "01",
    icon: `${ICON}pub-shipped.svg`,
    title: "Release shipped",
    text: "A signed deployment record exists.",
    highlight: false,
  },
  {
    num: "02",
    icon: `${ICON}pub-verifies.svg`,
    title: "Owner verifies",
    text: "Product, version and scope confirmed.",
    highlight: false,
  },
  {
    num: "03",
    icon: `${ICON}pub-approved.svg`,
    title: "Wording approved",
    text: "The release manager signs off the text.",
    highlight: false,
  },
  {
    num: "04",
    icon: `${ICON}pub-published.svg`,
    title: "Published",
    text: "With a permanent ID and link.",
    highlight: false,
  },
  {
    num: "05",
    icon: `${ICON}pub-corrected.svg`,
    title: "Corrected openly",
    text: "Any later change is dated and shown.",
    highlight: true,
  },
] as const;

export default function PublishingWorkflow() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#00C8B8]">
              / How a note is published
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Shipped, verified, approved, then posted"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
          />
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 text-[17px] leading-[28px] text-[#B7CCCD]">
              Plans and roadmaps never appear here. A note starts from a real
              deployment record.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={0.05 * i}>
              <article
                className={`flex h-full flex-col gap-2.5 rounded-[16px] border p-[21px] ${
                  step.highlight
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <span
                  className={`text-[13px] font-bold ${
                    step.highlight ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                  }`}
                >
                  {step.num}
                </span>

                <div className="flex items-center gap-2">
                  <Image
                    src={step.icon}
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px] shrink-0"
                  />
                  <h3 className="text-[17px] font-bold leading-snug text-white">
                    {step.title}
                  </h3>
                </div>

                <p
                  className={`text-[14px] leading-[1.5] ${
                    step.highlight ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                  }`}
                >
                  {step.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
