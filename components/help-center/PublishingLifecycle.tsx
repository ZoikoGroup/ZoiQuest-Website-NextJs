import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/help-center/icons/";

const STAGES = [
  {
    number: "01",
    title: "Problem reported",
    description: "A recurring symptom is spotted.",
    icon: "pub-reported.svg",
    highlighted: false,
  },
  {
    number: "02",
    title: "Reproduced",
    description: "Confirmed on the released version.",
    icon: "pub-reproduced.svg",
    highlighted: false,
  },
  {
    number: "03",
    title: "Safety review",
    description: "Steps checked for risk and data exposure.",
    icon: "pub-safety.svg",
    highlighted: false,
  },
  {
    number: "04",
    title: "Approved",
    description: "By an owner who didn't write it.",
    icon: "pub-approved.svg",
    highlighted: false,
  },
  {
    number: "05",
    title: "Corrected or withdrawn",
    description: "Expired answers are hidden, with a dated note.",
    icon: "pub-corrected.svg",
    highlighted: true,
  },
] as const;

export default function PublishingLifecycle() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[780px] text-center">
          <Reveal>
            <p className="text-[14px] font-bold text-[#00C8B8]">
              / How answers are published
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text="Reproduced, reviewed for safety, then released"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#B7CCCD]">
              Drafts and private support cases never appear in public search.
              Unsafe advice is corrected in the open, never silently.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((stage, i) => (
            <Reveal key={stage.number} delay={0.05 * i}>
              <div
                className={`flex h-full flex-col gap-2.5 rounded-[16px] border p-[21px] ${
                  stage.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <span
                  className={`text-[13px] font-bold ${
                    stage.highlighted ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                  }`}
                >
                  {stage.number}
                </span>

                <div className="flex items-start gap-2">
                  <Image
                    src={`${ICON}${stage.icon}`}
                    alt=""
                    width={18}
                    height={18}
                    className="mt-0.5 h-[18px] w-[18px] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-[17px] font-bold leading-[1.3] text-white">
                    {stage.title}
                  </h3>
                </div>

                <p
                  className={`text-[14px] leading-[1.5] ${
                    stage.highlighted ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                  }`}
                >
                  {stage.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
