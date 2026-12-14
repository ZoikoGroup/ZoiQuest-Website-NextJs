import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

const FAMILIES = [
  {
    image: `${IMG}family-search-visibility.webp`,
    alt: "Search visibility measurement",
    icon: `${ICON}family-search-visibility.svg`,
    title: "Search visibility",
    description:
      "Eligible result appearances, or source-qualified weighting, across a fixed query set.",
    notText: "Not impressions or site traffic",
  },
  {
    image: `${IMG}family-ai-mentions.webp`,
    alt: "AI answer mentions measurement",
    icon: `${ICON}family-ai-mentions.svg`,
    title: "AI answer mentions",
    description:
      "Eligible answers that contain a resolved brand or entity mention under a stated method.",
    notText: "Not citations or unique visitors",
  },
  {
    image: `${IMG}family-ai-citations.webp`,
    alt: "AI citations measurement",
    icon: `${ICON}family-ai-citations.svg`,
    title: "AI citations",
    description:
      "Eligible referenced sources, attributed under a declared mapping.",
    notText: "Not automatically a brand mention",
  },
];

/** Section 3 — Three measurement families (Search, AI mentions and AI citations are different things) */
export default function MeasurementFamilies() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[920px] flex-col items-center gap-[15px] text-center">
            <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
              / Three measurement families
            </p>
            <SplitText
              as="h2"
              text="Search, AI mentions and AI citations are different things"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Each has its own numerator, its own denominator and its own limits.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-3">
          {FAMILIES.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.28)]">
                <div className="relative h-[240px] w-full shrink-0 overflow-hidden bg-[#0B3D44]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 396px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </div>

                  <h3 className="mt-3 text-2xl font-bold leading-[31.2px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-6 text-[#4A5F62]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-dashed border-[#DCE8E8] pt-3">
                    <Image
                      src={`${ICON}warning-x.svg`}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] shrink-0"
                    />
                    <span className="text-sm font-semibold text-[#A14A45]">
                      {item.notText}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
