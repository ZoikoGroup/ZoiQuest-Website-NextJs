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
    description: "By a subject expert.",
    icon: "/images/tools-templates/icons/pub-1.svg",
  },
  {
    step: "02",
    title: "Content review",
    description: "Facts and sources checked.",
    icon: "/images/tools-templates/icons/pub-2.svg",
  },
  {
    step: "03",
    title: "Accessibility",
    description: (
      <>
        <span className="xl:whitespace-nowrap">
          Headings, labels and tables
        </span>
        <br className="hidden xl:inline" /> tested.
      </>
    ),
    icon: "/images/tools-templates/icons/pub-3.svg",
  },
  {
    step: "04",
    title: "Rights check",
    description: (
      <>
        <span className="xl:whitespace-nowrap">Reuse terms and</span>
        <br className="hidden xl:inline" /> attribution cleared.
      </>
    ),
    icon: "/images/tools-templates/icons/pub-4.svg",
  },
  {
    step: "05",
    title: "Published",
    description: (
      <>
        <span className="xl:whitespace-nowrap">With version, owner and</span>
        <br className="hidden xl:inline" /> review date.
      </>
    ),
    icon: "/images/tools-templates/icons/pub-5.svg",
    highlighted: true,
  },
];

/** Section 12 — How templates are published (Reviewed before it reaches you) */
export default function PublishingProcess() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / How templates are published
            </p>

            <SplitText
              as="h2"
              text="Reviewed before it reaches you"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[600px] text-[15px] leading-[26px] text-[#51696B] lg:text-[17px] lg:leading-[28px] lg:whitespace-nowrap">
              Every template and every file format passes its own checks.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-5">
          {STAGES.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 50}>
              <li
                className={`flex h-full min-h-[185px] flex-col rounded-[16px] border p-5 min-[1400px]:p-[22px] ${
                  item.highlighted
                    ? "border-[#10535A] bg-[#10535A]"
                    : "border-[#E3ECEC] bg-white"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-[12px] ${
                      item.highlighted ? "bg-white/[0.14]" : "bg-[#E2F7F4]"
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
                      item.highlighted ? "text-[#B7E4DF]" : "text-[#0A6B66]"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3
                  className={`mt-3.5 text-[18px] font-bold leading-[24px] min-[1400px]:text-[19px] min-[1400px]:leading-[25.95px] ${
                    item.highlighted ? "text-white" : "text-[#0C2E30]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-2 text-[13px] font-normal leading-[20.5px] min-[1400px]:text-[15px] min-[1400px]:leading-[22.5px] ${
                    item.highlighted ? "text-[#D2E6E6]" : "text-[#51696B]"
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
