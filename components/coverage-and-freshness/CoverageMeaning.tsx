import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const FACTORS = [
  {
    image: "/images/coverage-and-freshness/meaning-market.png",
    icon: "/images/coverage-and-freshness/icons/meaning-market.svg",
    title: "Market",
    description: "The country or territory being measured.",
  },
  {
    image: "/images/coverage-and-freshness/meaning-language.png",
    icon: "/images/coverage-and-freshness/icons/meaning-language.svg",
    title: "Language",
    description: "The language of observed queries, not of this website.",
  },
  {
    image: "/images/coverage-and-freshness/meaning-source.png",
    icon: "/images/coverage-and-freshness/icons/meaning-source.svg",
    title: "Source and surface",
    description: "Search, AI or another family, where signed.",
  },
  {
    image: "/images/coverage-and-freshness/meaning-period.png",
    icon: "/images/coverage-and-freshness/icons/meaning-period.svg",
    title: "Period",
    description: "The dates the evidence actually covers.",
  },
];

/** Section 04 — What coverage means (Four things, taken together) */
export default function CoverageMeaning() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / What coverage means
            </p>
            <SplitText
              as="h2"
              text="Four things, taken together"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[665px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              A market, a language, a source and a period. Coverage exists only
              for a combination that has a signed record.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {FACTORS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <article className="flex h-full min-h-[401px] flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[293/210] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 295px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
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

                  <h3 className="mt-3.5 text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[15px] leading-6 text-[#4A5F62]">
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
