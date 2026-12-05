import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const REASONS = [
  {
    num: "1",
    icon: "/images/compare-countries/icons/diff-language.svg",
    title: "Language and wording",
    text: "People search in different words, so the same topic can look different.",
  },
  {
    num: "2",
    icon: "/images/compare-countries/icons/diff-provider.svg",
    title: "Provider and interface",
    text: "Each search engine or AI answer works in its own way.",
  },
  {
    num: "3",
    icon: "/images/compare-countries/icons/diff-rights.svg",
    title: "Source rights and sampling",
    text: "What was collected, and how much, varies by source and market.",
  },
  {
    num: "4",
    icon: "/images/compare-countries/icons/diff-device.svg",
    title: "Device and date",
    text: "Mixed devices or uneven periods can change what is seen.",
  },
];

/** Section 08 — WHY DIFFERENT (Four reasons two countries can look different) */
export default function WhyDifferent() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[480fr_672fr] lg:gap-14 xl:gap-[88px]">
          <Reveal>
            <div
              className="relative h-[400px] w-full overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[480px] lg:h-[560px]"
              style={{
                backgroundImage:
                  "linear-gradient(150deg, #0F5058 0%, #07282C 100%)",
              }}
            >
              <Image
                src="/images/compare-countries/why-different-map.png"
                alt="Person studying a map with notes"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 flex h-[47px] w-[264px] items-center rounded-[16px] bg-white px-[18px] py-4 shadow-[0_12px_30px_rgba(7,40,44,0.16)] sm:w-[300px]">
                <span className="text-[12px] font-semibold leading-[15.3px] text-[#4A5F62]">
                  A difference is a question first
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Why numbers differ
              </p>
              <SplitText
                as="h2"
                lines={["Four reasons two countries", "can look different"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                None of them is a market-performance change. Check each before
                <br className="hidden md:inline" /> drawing a conclusion.
              </p>

              <div className="mt-8 flex flex-col">
                {REASONS.map((item, i) => (
                  <div
                    key={item.num}
                    className={`flex items-start gap-4 py-6 ${
                      i > 0 ? "border-t border-[#DCE8E8]" : ""
                    }`}
                  >
                    <span className="mt-3 w-6 shrink-0 text-[14px] font-bold leading-[17.85px] text-[#0A766F]">
                      {item.num}
                    </span>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-6 text-[#4A5F62]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[13px] leading-[19.5px] text-[#4A5F62]">
                Regional context is explained without stereotypes or guesses
                about people.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
