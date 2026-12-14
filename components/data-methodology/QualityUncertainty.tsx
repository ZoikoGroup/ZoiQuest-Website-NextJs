import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CARDS = [
  {
    image: "/images/data-methodology/quality-control.png",
    icon: "/images/data-methodology/icons/quality-control.svg",
    title: "Quality control",
    description:
      "Duplicates, schema errors, bias, parse errors and rights-based rejections are checked before use.",
  },
  {
    image: "/images/data-methodology/quality-normalisation.png",
    icon: "/images/data-methodology/icons/quality-normalisation.svg",
    title: "Normalisation",
    description:
      "The original record is preserved. Entity and metric transformations are versioned.",
  },
];

/** Section 09 — Quality and uncertainty (What we check, and what we cannot promise) */
export default function QualityUncertainty() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Quality and uncertainty
              </p>
              <SplitText
                as="h2"
                lines={["What we check, and what", "we cannot promise"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Complete, partial and unsupported are different. So is no sample
                versus zero.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 90}>
              <article className="flex h-full min-h-[489px] flex-col overflow-hidden rounded-[32px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[606/280] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 608px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>

                  <h3 className="mt-3 text-[24px] font-bold leading-[31.2px] tracking-[-0.01em] text-[#07282C]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-6 text-[#4A5F62]">
                    {card.description}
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
