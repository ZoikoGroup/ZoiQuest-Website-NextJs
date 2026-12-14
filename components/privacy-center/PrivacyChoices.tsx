import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CHOICES: {
  title: string;
  description: ReactNode;
  icon: string;
}[] = [
  {
    title: "Marketing emails",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Optional, and kept separate from service
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          messages. Every email will include an
        </span>
        <br className="hidden lg:inline" /> unsubscribe link.
      </>
    ),
    icon: "/images/privacy-center/icons/choice-1.svg",
  },
  {
    title: "Optional analytics",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Non-essential measurement runs only after
        </span>
        <br className="hidden lg:inline" /> consent wherever the law requires
        it.
      </>
    ),
    icon: "/images/privacy-center/icons/choice-2.svg",
  },
  {
    title: "Cookie preferences",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Each purpose is controlled separately, your
        </span>
        <br className="hidden lg:inline" />{" "}
        <span className="lg:whitespace-nowrap">
          saved state is shown, and you can withdraw
        </span>
        <br className="hidden lg:inline" /> at any time.
      </>
    ),
    icon: "/images/privacy-center/icons/choice-3.svg",
  },
];

/** Section 09 — Privacy choices (Real controls only, never decorative switches) */
export default function PrivacyChoices() {
  return (
    <section
      id="privacy-choices"
      className="w-full scroll-mt-24 rounded-[28px] bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Privacy choices
            </p>

            <SplitText
              as="h2"
              lines={["Real controls only, never decorative", "switches"]}
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 max-w-[820px] text-[15px] leading-[25px] tracking-[-0.01em] text-[#51696B] min-[1400px]:text-[16.5px] min-[1400px]:leading-[28px] min-[1400px]:tracking-[-0.005em]">
              <span className="lg:whitespace-nowrap">
                The choices available to you depend on the service and the rules
                that apply. Each
              </span>
              <br className="hidden md:inline" /> control appears only once a
              working preference system stores your choice.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-[64px] lg:grid-cols-3">
          {CHOICES.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="flex h-full min-h-[217px] flex-col rounded-[18px] border border-[#E3ECEC] bg-white p-5 min-[1400px]:p-[25px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#E2F7F4]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <span className="inline-flex h-[26px] items-center rounded-full bg-[#F4F8F8] px-2.5 text-[12px] font-bold leading-[16.39px] text-[#51696B]">
                    Not yet available
                  </span>
                </div>

                <h3 className="mt-3.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[12.5px] leading-[20px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[14px] min-[1400px]:leading-[22px] min-[1400px]:tracking-[-0.01em]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
