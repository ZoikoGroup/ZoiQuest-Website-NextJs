import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DEFINITIONS = [
  {
    word: "Demand",
    text: (
      <>
        Observed search interest for
        <br className="hidden min-[1400px]:inline" /> commerce queries, not
        units
        <br className="hidden min-[1400px]:inline" /> sold.
      </>
    ),
  },
  {
    word: "Visibility",
    text: (
      <>
        Where a product or category
        <br className="hidden min-[1400px]:inline" /> appears on a named
        surface.
      </>
    ),
  },
  {
    word: "Feed quality",
    text: (
      <>
        Whether required product
        <br className="hidden min-[1400px]:inline" /> facts are present and
        <br className="hidden min-[1400px]:inline" /> consistent.
      </>
    ),
  },
  {
    word: "Orders",
    text: (
      <>
        Authorized first-party
        <br className="hidden min-[1400px]:inline" /> transactions. Private by
        <br className="hidden min-[1400px]:inline" /> default.
      </>
    ),
  },
  {
    word: "Unknown",
    text: (
      <>
        No qualifying observation. No
        <br className="hidden min-[1400px]:inline" /> conclusion can be drawn.
      </>
    ),
  },
];

/** Section 03 — DEFINITIONS STRIP (Five words, used exactly) */
export default function DefinitionsStrip() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Plain definitions
              </p>
              <SplitText
                as="h2"
                text="Five words, used exactly"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[596px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Compare like with like: the same item, market, period, source
                <br className="hidden min-[1400px]:inline" /> and units before
                drawing a conclusion.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-12 grid grid-cols-1 gap-6 border-t-2 border-[#07282C] pt-[26px] sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-0">
            {DEFINITIONS.map((item, i) => (
              <div
                key={item.word}
                className={`flex flex-col gap-[9px] ${
                  i > 0 ? "lg:border-l lg:border-[#DCE8E8] lg:pl-5" : ""
                } ${i < DEFINITIONS.length - 1 ? "lg:pr-5" : ""}`}
              >
                <h3 className="text-[19px] font-bold leading-[24.23px] text-[#07282C]">
                  {item.word}
                </h3>
                <p className="max-w-[218px] text-[15px] leading-[23.25px] text-[#4A5F62]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
