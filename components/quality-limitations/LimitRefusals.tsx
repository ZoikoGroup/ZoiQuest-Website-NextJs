import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const REFUSALS = [
  {
    icon: "/images/quality-limitations/icons/refusal-correctness.svg",
    text: "Quality context is not a guarantee of correctness",
  },
  {
    icon: "/images/quality-limitations/icons/refusal-score.svg",
    text: "A high score does not certify accuracy",
  },
  {
    icon: "/images/quality-limitations/icons/refusal-volume.svg",
    text: "Volume is not completeness",
  },
  {
    icon: "/images/quality-limitations/icons/refusal-coverage.svg",
    text: "Coverage is not universal",
  },
  {
    icon: "/images/quality-limitations/icons/refusal-cause.svg",
    text: "An observed change is not a proven cause",
  },
  {
    icon: "/images/quality-limitations/icons/refusal-current.svg",
    text: "“Current” always carries a date",
  },
];

/** Section 13 — Honest about limits (What a quality label can't promise) */
export default function LimitRefusals() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Honest about limits</span>
            </p>
            <SplitText
              as="h2"
              text="What a quality label can’t promise"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[740px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Clear boundaries keep the measure trustworthy. These are the
              claims the page refuses to make.
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="mx-auto mt-12 flex max-w-[960px] flex-wrap justify-center gap-3.5 lg:mt-16">
            {REFUSALS.map((item) => (
              <div
                key={item.text}
                className="inline-flex min-h-[57px] items-center gap-2.5 rounded-full border border-[#DCE8E8] bg-white px-[25px] py-3.5 text-[15.5px] font-semibold leading-[24.8px] text-[#0C2E30]"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
