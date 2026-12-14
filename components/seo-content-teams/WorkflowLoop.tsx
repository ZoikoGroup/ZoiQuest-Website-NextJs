import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const STEPS = [
  {
    num: "01",
    icon: "/images/seo-content-teams/icons/loop-research.svg",
    title: "Research",
    text: (
      <>
        Understand the intent behind
        <br className="hidden sm:inline" /> a topic.
      </>
    ),
  },
  {
    num: "02",
    icon: "/images/seo-content-teams/icons/loop-diagnose.svg",
    title: "Diagnose",
    text: (
      <>
        Find why you&apos;re absent or
        <br className="hidden sm:inline" /> slipping.
      </>
    ),
  },
  {
    num: "03",
    icon: "/images/seo-content-teams/icons/loop-prioritize.svg",
    title: "Prioritize",
    text: (
      <>
        Rank by evidence and
        <br className="hidden sm:inline" /> relevance.
      </>
    ),
  },
  {
    num: "04",
    icon: "/images/seo-content-teams/icons/loop-brief.svg",
    title: "Brief",
    text: (
      <>
        A clear, evidenced content or
        <br className="hidden sm:inline" /> fix brief.
      </>
    ),
  },
  {
    num: "05",
    icon: "/images/seo-content-teams/icons/loop-review.svg",
    title: "Review",
    text: (
      <>
        An editor decides — you stay
        <br className="hidden sm:inline" /> in control.
      </>
    ),
  },
];

/** Section 5 — The workflow (From evidence to a brief you can hand off) */
export default function WorkflowLoop() {
  return (
    <section className="relative w-full overflow-hidden bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[14.9px] pt-[2.5px]">
            <Eyebrow tone="dark">The workflow</Eyebrow>
            <SplitText
              as="h2"
              text="From evidence to a brief you can hand off"
              className="text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="max-w-[798px] pt-[1.1px] text-lg leading-7 text-[#BFE0DC] sm:text-[20px] sm:leading-[32px]">
              A practitioner path that ends with a person deciding — not an
              auto-published page.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <Reveal key={step.num} delay={index * 90} className="h-full">
              <div className="relative flex h-full flex-col gap-[5.3px] rounded-[18px] border border-white/13 bg-white/5 p-[22px] transition-all duration-300 hover:-translate-y-1 hover:border-[#00C8B8]/40 hover:bg-white/[0.08]">
                <div className="flex items-start justify-between">
                  <div className="flex size-[42px] items-center justify-center rounded-[12px] bg-[#00C8B8]/16">
                    <Image
                      src={step.icon}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5"
                    />
                  </div>
                  <span className="text-[13px] font-bold leading-[20.8px] text-[#5E8A86]">
                    {step.num}
                  </span>
                </div>

                <h3 className="pt-[8.7px] text-base font-bold leading-[17.28px] tracking-[-0.018em] text-white">
                  {step.title}
                </h3>
                <p className="text-[13.5px] leading-[21.6px] text-[#BFE0DC]">
                  {step.text}
                </p>

                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-[15px] top-1/2 h-[2px] w-[14px] -translate-y-1/2 bg-white/20"
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
