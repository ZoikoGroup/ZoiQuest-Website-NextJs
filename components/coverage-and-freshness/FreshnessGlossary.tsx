import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CLOCKS = [
  {
    num: "01",
    image: "/images/coverage-and-freshness/glossary-observed.png",
    title: "Observed",
    description: "When the signal was seen at its source.",
  },
  {
    num: "02",
    image: "/images/coverage-and-freshness/glossary-published.png",
    title: "Source published",
    description: "When the source made it available.",
  },
  {
    num: "03",
    image: "/images/coverage-and-freshness/glossary-received.png",
    title: "Received",
    description: "When it arrived with us.",
  },
  {
    num: "04",
    image: "/images/coverage-and-freshness/glossary-processed.png",
    title: "Processed",
    description: "When it was cleaned and normalised.",
  },
  {
    num: "05",
    image: "/images/coverage-and-freshness/glossary-reviewed.png",
    title: "Review & published",
    description: "When a person approved it for the public.",
  },
];

/** Section 09 — Freshness glossary (Five clocks, none standing in for another) */
export default function FreshnessGlossary() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Freshness glossary
            </p>
            <SplitText
              as="h2"
              text="Five clocks, none standing in for another"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[540px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              “Fresh” can mean several things. We name each one.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {CLOCKS.map((item, idx) => (
            <Reveal key={item.num} delay={idx * 65}>
              <article className="flex h-full min-h-[270px] flex-col overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[233/150] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 235px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 inline-flex h-[27px] items-center rounded-full bg-white px-3 text-[13px] font-bold leading-[16.57px] text-[#07282C]">
                    {item.num}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-[18px] pb-6 pt-4">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-6 text-[#4A5F62]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
