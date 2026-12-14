import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DEFINITIONS = [
  {
    title: "Service area",
    text: "Where a legitimate operation serves, subject to provider eligibility and privacy.",
  },
  {
    title: "Served market",
    text: "The country and language a reader chooses to research.",
  },
  {
    title: "Visitor position",
    text: "Where a searcher happens to be. It is not the business’s footprint.",
  },
];

/** Section 05 — TERRITORY RINGS (Three places that are easy to confuse) */
export default function TerritoryRings() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[520fr_576fr] lg:gap-14 xl:gap-[88px]">
          <Reveal>
            <div
              aria-label="Three nested areas: visitor position, served market, service area"
              className="relative mx-auto flex size-[320px] items-center justify-center rounded-full border-2 border-dashed border-[#7FCFC6] bg-[#E0F4F1] sm:size-[440px] lg:size-[520px]"
            >
              <span className="absolute top-[22px] text-[14px] font-bold leading-[17.85px] text-[#07282C] sm:top-[37px]">
                Served market
              </span>

              <div className="relative flex size-[218px] items-center justify-center rounded-full border-2 border-[#00C8B8] bg-[#BFE9E3] sm:size-[295px] lg:size-[343px]">
                <span className="absolute top-[18px] text-[14px] font-bold leading-[17.85px] text-[#07282C] sm:top-[34px]">
                  Service area
                </span>

                <div className="flex size-[116px] flex-col items-center justify-center gap-1.5 rounded-full bg-[#10535A] text-center sm:size-[144px] lg:size-[156px]">
                  <Image
                    src="/images/improve-local-presence/icons/territory-pin.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="size-[18px]"
                  />
                  <span className="text-[12px] font-bold leading-[16.57px] text-white sm:text-[13px]">
                    Visitor position
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Service territory
              </p>
              <SplitText
                as="h2"
                lines={["Three places that are", "easy to confuse"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                An illustrative boundary, described in text and never drawn
                <br className="hidden md:inline" /> as a promise.
              </p>

              <div className="mt-2 flex flex-col gap-5">
                {DEFINITIONS.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-1.5 border-l-[3px] border-[#00C8B8] pl-[18px]"
                  >
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-6 text-[#4A5F62]">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
