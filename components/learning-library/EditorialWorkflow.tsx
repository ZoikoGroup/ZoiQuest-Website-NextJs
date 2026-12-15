import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const STAGES: {
  step: string;
  title: string;
  description: ReactNode;
  icon: string;
  highlighted?: boolean;
}[] = [
  {
    step: "01",
    title: "Drafted",
    description: (
      <>
        <span className="lg:whitespace-nowrap">With sources and fictional</span>
        <br className="hidden lg:inline" /> data.
      </>
    ),
    icon: "/images/learning-library/icons/pub-1.svg",
  },
  {
    step: "02",
    title: "Expert review",
    description: "By a subject specialist.",
    icon: "/images/learning-library/icons/pub-2.svg",
  },
  {
    step: "03",
    title: "Accessibility check",
    description: (
      <>
        <span className="lg:whitespace-nowrap">Text, captions and</span>
        <br className="hidden lg:inline" /> keyboard.
      </>
    ),
    icon: "/images/learning-library/icons/pub-3.svg",
  },
  {
    step: "04",
    title: "Published",
    description: (
      <>
        <span className="lg:whitespace-nowrap">With a level, owner and</span>
        <br className="hidden lg:inline" /> review date.
      </>
    ),
    icon: "/images/learning-library/icons/pub-4.svg",
  },
  {
    step: "05",
    title: "Re-reviewed",
    description: (
      <>
        <span className="lg:whitespace-nowrap">Updated or replaced when</span>
        <br className="hidden lg:inline" /> sources change.
      </>
    ),
    icon: "/images/learning-library/icons/pub-5.svg",
    highlighted: true,
  },
];

/** Section 13 — How lessons are published (Checked by experts, kept up to date) */
export default function EditorialWorkflow() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#00C8B8]">
              / How lessons are published
            </p>

            <SplitText
              as="h2"
              text="Checked by experts, kept up to date"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[780px] text-[15px] leading-[26px] tracking-normal text-[#B7CCCD] lg:text-[17px] lg:leading-[28.05px]">
              <span className="lg:whitespace-nowrap">
                Search and AI platforms change. Lessons are re-reviewed,
                updated or replaced when
              </span>
              <br className="hidden md:inline" /> their sources change.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-5">
          {STAGES.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 50}>
              <li
                className={`flex min-h-[185px] flex-col rounded-[16px] border p-4 xl:p-5 min-[1400px]:p-[22px] ${
                  item.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] ${
                      item.highlighted ? "bg-white/[0.14]" : "bg-[#1B4A4F]"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <span
                    className={`text-[14px] font-bold leading-[19.12px] ${
                      item.highlighted ? "text-[#B7E4DF]" : "text-[#7FA3A5]"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-3.5 text-[18px] font-bold leading-[24px] tracking-normal text-white min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px]">
                  {item.title}
                </h3>

                <p
                  className={`mt-2 text-[14px] font-normal leading-[21px] tracking-normal min-[1400px]:text-[15px] min-[1400px]:leading-[22.5px] ${
                    item.highlighted ? "text-[#D2E6E6]" : "text-[#B7CCCD]"
                  }`}
                >
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
