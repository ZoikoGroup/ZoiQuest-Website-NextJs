import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const COMPARISONS = [
  {
    image: "/images/coverage-and-freshness/compare-valid.png",
    alt: "Two colleagues comparing",
    title: "Valid",
    headingIcon: "/images/coverage-and-freshness/icons/compare-valid.svg",
    bulletIcon: "/images/coverage-and-freshness/icons/compare-check.svg",
    cardClass: "border border-[#00C8B8]",
    items: [
      "Matched method",
      "Matched period",
      "Both covered, and current enough",
    ],
  },
  {
    image: "/images/coverage-and-freshness/compare-withheld.png",
    alt: "Mismatched boxes",
    title: "Withheld",
    headingIcon: "/images/coverage-and-freshness/icons/compare-withheld.svg",
    bulletIcon: "/images/coverage-and-freshness/icons/compare-cross.svg",
    cardClass: "border border-dashed border-[#DCE8E8]",
    items: [
      "Method or period differs",
      "One side limited or stale",
      "The mismatch is explained instead",
    ],
  },
];

/** Section 12 — Comparing markets (A ranking is only fair when the method and period match) */
export default function ComparingMarkets() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Comparing markets
            </p>
            <SplitText
              as="h2"
              text="A ranking is only fair when the method and period match"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:whitespace-nowrap lg:text-[31px] xl:text-[40px] min-[1400px]:text-[47px] min-[1400px]:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {COMPARISONS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 90}>
              <article
                className={`flex h-full min-h-[429px] flex-col overflow-hidden rounded-[32px] bg-white ${card.cardClass}`}
              >
                <div className="relative aspect-[606/240] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 608px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={card.headingIcon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px] shrink-0"
                    />
                    <h3 className="text-[24px] font-bold leading-[31.2px] tracking-[-0.01em] text-[#07282C]">
                      {card.title}
                    </h3>
                  </div>

                  <ul className="mt-3.5 flex flex-col gap-2.5">
                    {card.items.map((text) => (
                      <li key={text} className="flex items-center gap-3">
                        <Image
                          src={card.bulletIcon}
                          alt=""
                          width={22}
                          height={22}
                          unoptimized
                          className="size-[22px] shrink-0"
                        />
                        <span className="text-[16px] leading-[20.4px] text-[#07282C]">
                          {text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
