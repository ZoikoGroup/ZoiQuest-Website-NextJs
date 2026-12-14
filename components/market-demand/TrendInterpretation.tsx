import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICONS = "/images/market-demand/icons/";

const TRENDS = [
  {
    chart: `${ICONS}trend-seasonality.svg`,
    title: "Seasonality",
    text: "Recurs in comparable periods, once coverage and method are accounted for.",
  },
  {
    chart: `${ICONS}trend-spike.svg`,
    title: "One-off spike",
    text: "A single peak is not a pattern. It needs a baseline before anyone calls it an anomaly.",
  },
  {
    chart: `${ICONS}trend-emerging.svg`,
    title: "Emerging",
    text: "A sustained rise over a defined window, with enough coverage to trust it.",
  },
  {
    chart: `${ICONS}trend-declining.svg`,
    title: "Declining",
    text: "A sustained fall. Check for a method change before reading it as a loss of interest.",
  },
] as const;

export default function TrendInterpretation() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <Reveal>
              <div className="text-[13px] font-bold tracking-[0.04em] text-[#0A766F]">
                <span className="text-[#00C8B8]">/</span> Trend interpretation
              </div>
            </Reveal>
            <SplitText
              as="h2"
              text="A shape is a question, not an answer"
              className={`mt-3 ${H2}`}
            />
          </div>
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <p className="text-[16px] leading-[1.6] text-[#4A5F62] sm:text-[17px]">
              A change may reflect seasonality, sampling, provider method or a
              real shift in observed interest. No cause is concluded.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRENDS.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <div className="flex h-full flex-col gap-2.5 rounded-[24px] border border-[#DCE8E8] bg-white p-[22px]">
                <div className="rounded-[16px] bg-[#F4F8F8] p-3">
                  <Image
                    src={item.chart}
                    alt={`${item.title} chart`}
                    width={228}
                    height={103}
                    className="h-auto w-full"
                    unoptimized
                  />
                </div>
                <h3 className="mt-1 text-[17px] font-bold leading-[1.3] text-[#07282C]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.55] text-[#4A5F62]">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
