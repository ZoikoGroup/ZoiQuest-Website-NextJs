import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FAMILIES = [
  {
    title: "Observed ranking",
    subtitle: "Position, per declared query",
    bars: [77, 53, 38, 24],
    variant: "observed" as const,
  },
  {
    title: "Mention rate",
    subtitle: "Share of sampled answers",
    bars: [34, 64, 47],
    variant: "modeled" as const,
  },
  {
    title: "Citation rate",
    subtitle: "Share citing a source",
    bars: [26, 43, 30, 60, 52],
    variant: "citation" as const,
  },
  {
    title: "Traffic class",
    subtitle: "Banded, never exact",
    bars: [29, 57, 86],
    variant: "normalized" as const,
  },
];

/** Section 06 — METRIC FAMILIES (Five measures that never share an axis) */
export default function MetricFamilies() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Metric families
              </p>
              <SplitText
                as="h2"
                lines={["Five measures that never", "share an axis"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Each has its own unit and denominator. Mixing them on one
                <br className="hidden md:inline" /> scale would mean nothing, so
                the page never does.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {FAMILIES.map((item, i) => (
            <Reveal key={item.title} delay={i * 75} className="h-full">
              <div className="flex h-full flex-col rounded-[20px] border border-[#DCE8E8] bg-white p-[21px]">
                <div className="flex h-[110px] items-end justify-between gap-[6px] rounded-[12px] bg-[#F4F8F8] px-3 pb-3 pt-4">
                  {item.bars.map((height, bIdx) => {
                    if (item.variant === "modeled") {
                      return (
                        <span
                          key={bIdx}
                          className="flex-1 rounded-t-[4px]"
                          style={{
                            height: `${height}px`,
                            backgroundImage:
                              "repeating-linear-gradient(135deg, #10535A 0px, #10535A 4px, #7FCFC6 4px, #7FCFC6 8px)",
                          }}
                        />
                      );
                    }
                    const colorClass =
                      item.variant === "observed"
                        ? "bg-[#10535A]"
                        : item.variant === "citation"
                          ? "bg-[#00C8B8]"
                          : "bg-[#9AA9AB]";
                    return (
                      <span
                        key={bIdx}
                        className={`flex-1 rounded-t-[4px] ${colorClass}`}
                        style={{ height: `${height}px` }}
                      />
                    );
                  })}
                </div>

                <h3 className="mt-[14px] text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[16.57px] text-[#4A5F62]">
                  {item.subtitle}
                </p>

                <span className="ml-[31px] mt-2 inline-flex h-[22px] w-fit items-center rounded-[6px] bg-[#FFF6E0] px-2 py-1 text-[11px] font-bold uppercase leading-[14.02px] tracking-[0.06em] text-[#8F6209]">
                  Own axis
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-12 flex flex-wrap items-center gap-7 lg:mt-16">
            <div className="flex items-center gap-2">
              <span className="size-[18px] rounded-[5px] bg-[#10535A]" />
              <span className="text-[14px] font-semibold leading-[17.85px] text-[#07282C]">
                Observed
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="size-[18px] rounded-[5px] border border-[#10535A]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(135deg, #10535A 0px, #10535A 3px, #FFFFFF 3px, #FFFFFF 6px)",
                }}
              />
              <span className="text-[14px] font-semibold leading-[17.85px] text-[#07282C]">
                Modeled
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="size-[18px] rounded-[5px] bg-[#9AA9AB]" />
              <span className="text-[14px] font-semibold leading-[17.85px] text-[#07282C]">
                Normalized
              </span>
            </div>

            <p className="text-[14px] font-medium leading-[17.85px] text-[#4A5F62]">
              Index values are never read as volume.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
