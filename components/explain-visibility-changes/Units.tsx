import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SIGNALS = [
  {
    num: "1",
    title: "Organic search",
    subtitle: "Clicks, impressions, average position",
    text: "Provider-defined, within the chosen property and scope.",
  },
  {
    num: "2",
    title: "Results page",
    subtitle: "Appearances on a surface",
    text: "Which features appeared, observed for declared queries.",
  },
  {
    num: "3",
    title: "AI answers",
    subtitle: "Mentions and citations",
    text: "Observed in an eligible, sampled set of answers.",
  },
  {
    num: "4",
    title: "Referrals",
    subtitle: "Visits from a source",
    text: "Only where rights and measurement allow.",
  },
];

/** Section 04 — UNITS (Keep each signal in its own units) */
export default function Units() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Four signals, four units
            </p>
            <SplitText
              as="h2"
              text="Keep each signal in its own units"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[790px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Organic search, results-page appearance, AI answers and referrals
              are observed
              <br className="hidden md:inline" /> differently. They are
              explained one at a time and never collapsed into a generic
              <br className="hidden md:inline" /> score.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:mt-[72px]">
          {SIGNALS.map((item, i) => (
            <Reveal key={item.num} delay={i * 70}>
              <div
                className={`flex items-start gap-4 py-5 ${
                  i >= 2 ? "border-t border-[#DCE8E8]" : ""
                } ${i === 1 ? "border-t border-[#DCE8E8] md:border-t-0" : ""}`}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[22px] bg-[#10535A] text-[16px] font-bold leading-[20.4px] text-white">
                  {item.num}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] font-bold leading-[16.57px] text-[#0A766F]">
                    {item.subtitle}
                  </p>
                  <p className="text-[15px] leading-6 text-[#4A5F62]">
                    {item.text}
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
