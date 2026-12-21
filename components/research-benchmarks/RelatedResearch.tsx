import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/research-benchmarks/";
const ICON = "/images/research-benchmarks/icons/";

const RELATED_CARDS = [
  {
    eyebrow: "DATA & METHODOLOGY",
    title: "Data methodology",
    description: "How ZoiQuest collects and processes data.",
    image: "related-methodology.webp",
    href: "/data-methodology",
  },
  {
    eyebrow: "DATA & METHODOLOGY",
    title: "Coverage & freshness",
    description: "What's covered, and how current it is.",
    image: "related-coverage.webp",
    href: "/coverage-and-freshness",
  },
  {
    eyebrow: "LEARN THE FUNDAMENTALS",
    title: "AI search glossary",
    description: "Index, share, citation and more, defined.",
    image: "related-glossary.webp",
    href: "/#ai-search-glossary",
  },
  {
    eyebrow: "LEARN",
    title: "Learning library",
    description: "Including how to read observational research.",
    image: "related-library.webp",
    href: "/#learning-library",
  },
] as const;

export default function RelatedResearch() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[680px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#0A6B66]">
              / Related
            </p>
          </Reveal>
          <h2 className={`${H2} mt-3`}>
            <SplitText text="Go deeper" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#4C6669]">
              How our data works, and the terms used in our research.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 65}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative h-[180px] w-full overflow-hidden">
                  <Image
                    src={`${IMG}${card.image}`}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#0A6B66]">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-2 text-[19px] font-bold leading-[1.3] text-[#0C2E30]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.55] text-[#4C6669]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-base font-bold text-[#0A6B66]">
                    <span>Visit</span>
                    <Image
                      src={`${ICON}related-arrow.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
