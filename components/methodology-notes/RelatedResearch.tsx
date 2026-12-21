import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/methodology-notes/";
const ICON = "/images/methodology-notes/icons/";

const RELATED_CARDS = [
  {
    eyebrow: "RESEARCH & INSIGHTS",
    title: "Research benchmarks",
    description: "Methods-first studies on search and AI.",
    image: "related-benchmarks.webp",
    href: "/research-benchmarks",
  },
  {
    eyebrow: "RESEARCH & INSIGHTS",
    title: "Market briefings",
    description: "Territory and category trends.",
    image: "related-briefings.webp",
    href: "/#market-briefings",
  },
  {
    eyebrow: "DATA & METHODOLOGY",
    title: "Data methodology",
    description: "How ZoiQuest collects and processes data.",
    image: "related-data-methodology.webp",
    href: "/data-methodology",
  },
  {
    eyebrow: "LEARN THE FUNDAMENTALS",
    title: "AI search glossary",
    description: "Index, share, citation and more, defined.",
    image: "related-glossary.webp",
    href: "/#ai-search-glossary",
  },
] as const;

export default function RelatedResearch() {
  return (
    <section className="w-full bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[640px] text-center">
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
              How our data works, and our other research.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 70}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#DCE6E6] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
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

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A6B66]">
                      {card.eyebrow}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold leading-[1.3] text-[#0C2E30]">
                        {card.title}
                      </h3>
                      <Image
                        src={`${ICON}related-arrow.svg`}
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-sm leading-[1.55] text-[#4C6669]">
                      {card.description}
                    </p>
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
