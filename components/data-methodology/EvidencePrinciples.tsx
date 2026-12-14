import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PRINCIPLES: {
  key: string;
  image: string;
  icon: string;
  title: ReactNode;
  alt: string;
  description: string;
}[] = [
  {
    key: "source",
    image: "/images/data-methodology/principle-source.png",
    icon: "/images/data-methodology/icons/principle-source.svg",
    title: "Source eligibility",
    alt: "Source eligibility",
    description: "Only sources with verified rights are used.",
  },
  {
    key: "scoped",
    image: "/images/data-methodology/principle-scoped.png",
    icon: "/images/data-methodology/icons/principle-scoped.svg",
    title: "Scoped observation",
    alt: "Scoped observation",
    description: "Market, language, device and time are always stated.",
  },
  {
    key: "transformation",
    image: "/images/data-methodology/principle-transformation.png",
    icon: "/images/data-methodology/icons/principle-transformation.svg",
    title: (
      <>
        Transparent
        <br />
        transformation
      </>
    ),
    alt: "Transparent transformation",
    description: "Every change from the original record is versioned.",
  },
  {
    key: "interpretation",
    image: "/images/data-methodology/principle-interpretation.png",
    icon: "/images/data-methodology/icons/principle-interpretation.svg",
    title: (
      <>
        Evidence-first
        <br />
        interpretation
      </>
    ),
    alt: "Evidence-first interpretation",
    description: "Meaning follows the evidence, never the other way round.",
  },
];

/** Section 04 — Evidence principles (Four commitments behind every figure) */
export default function EvidencePrinciples() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center gap-[15px] text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Our evidence principles
            </p>
            <SplitText
              as="h2"
              text="Four commitments behind every figure"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => (
            <Reveal key={item.key} delay={idx * 70}>
              <article className="flex h-full min-h-[425px] flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[293/210] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading={idx === 0 ? "eager" : undefined}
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

                  <h3 className="mt-3.5 min-h-[50px] text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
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
