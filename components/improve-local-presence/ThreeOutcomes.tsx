import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const OUTCOMES = [
  {
    num: "01",
    title: "Know your place identity",
    text: (
      <>
        Is your business a storefront, a service-area business
        <br className="hidden lg:inline" /> or a hybrid, and what can be shown
        publicly?
      </>
    ),
  },
  {
    num: "02",
    title: "Read local results fairly",
    text: (
      <>
        Which observations are eligible, how they were
        <br className="hidden lg:inline" /> sampled, and what they cannot say.
      </>
    ),
  },
  {
    num: "03",
    title: "Choose a verified next step",
    text: (
      <>
        A proposed change with its evidence, reviewed and
        <br className="hidden lg:inline" /> authorized by the business owner.
      </>
    ),
  },
];

/** Section 03 — THREE OUTCOMES (Three research outcomes) */
export default function ThreeOutcomes() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / What this answers
              </p>
              <SplitText
                as="h2"
                text="Three research outcomes"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Who this use case serves, and what it helps you work out. It
                <br className="hidden md:inline" /> describes a research method.
                It does not run a live analysis.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 lg:mt-16">
          {OUTCOMES.map((item, i) => (
            <Reveal
              key={item.num}
              delay={i * 75}
              className={`flex flex-col ${
                i > 0
                  ? "border-t border-[#DCE8E8] pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0"
                  : ""
              } ${i < OUTCOMES.length - 1 ? "md:pr-10" : ""}`}
            >
              <span
                className="text-[64px] font-extrabold leading-none tracking-[-0.04em] text-transparent"
                style={{ WebkitTextStroke: "1.5px #00C8B8" }}
              >
                {item.num}
              </span>
              <h3 className="mt-3.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                {item.title}
              </h3>
              <p className="mt-3.5 text-[15px] leading-6 text-[#4A5F62]">
                {item.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
