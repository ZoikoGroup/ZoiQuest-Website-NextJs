import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CAUTIONS = [
  {
    image: "/images/explain-visibility-changes/caution-source-anomaly.png",
    icon: "/images/explain-visibility-changes/icons/caution-anomaly.svg",
    title: "Source anomaly",
    text: (
      <>
        A logging, freshness or aggregation limit on the
        <br className="hidden sm:inline" /> provider’s side, dated and cited
        when known.
      </>
    ),
  },
  {
    image: "/images/explain-visibility-changes/caution-aggregation.png",
    icon: "/images/explain-visibility-changes/icons/caution-aggregation.svg",
    title: "Aggregation difference",
    text: (
      <>
        Totals and breakdowns are built differently by
        <br className="hidden sm:inline" /> each provider, so they may not add
        up.
      </>
    ),
  },
  {
    image: "/images/explain-visibility-changes/caution-mix-change.png",
    icon: "/images/explain-visibility-changes/icons/caution-mix.svg",
    title: "Mix change",
    text: (
      <>
        The panel or the set of queries changed, so the
        <br className="hidden sm:inline" /> trend compares different things.
      </>
    ),
  },
];

/** Section 07 — CAUTION (Three ways a number moves while nothing changes) */
export default function Caution() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.74px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Before blaming anything
              </p>
              <SplitText
                as="h2"
                lines={[
                  "Three ways a number",
                  "moves while nothing",
                  "changes",
                ]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Check these first. Each can move a result without any real
                <br className="hidden md:inline" /> change in how people find
                you.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {CAUTIONS.map((item, i) => (
            <Reveal key={item.title} delay={i * 75} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#F0D58F] bg-[#FFFAF0]">
                <div
                  className="relative h-[190px] w-full shrink-0 overflow-hidden"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, #0F5058 0%, #07282C 100%)",
                  }}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col items-start px-6 pb-8 pt-[22px]">
                  <span className="flex size-12 items-center justify-center rounded-[14px] bg-[#FFF0C7]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-[14px] text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>

                  <p className="mt-[14px] flex-1 text-[15px] leading-6 text-[#4A5F62]">
                    {item.text}
                  </p>

                  <span className="mt-[14px] inline-flex h-[25px] items-center rounded-[6px] bg-[#FFF0C7] px-[9px] py-[5px] text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.04em] text-[#8F6209]">
                    Not a site defect
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
