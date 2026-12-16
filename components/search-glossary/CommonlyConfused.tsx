import Image from "next/image";
import { Reveal } from "@/components/home";
import { termId } from "./data";
import { CONTAINER, SplitIntro } from "./ui";

const IMG = "/images/search-glossary";

const PAIRS = [
  {
    a: "Crawling",
    b: "Indexing",
    body: "Fetching a page isn't the same as storing it for search.",
    image: `${IMG}/confused-crawling-indexing.webp`,
    alt: "Hand pointing a pen at charts on a printed report",
  },
  {
    a: "Citation",
    b: "Referral",
    body: "A source link shown isn't a visit to your site.",
    image: `${IMG}/confused-citation-referral.webp`,
    alt: "Two people looking at a laptop together outdoors",
  },
  {
    a: "Brand mention",
    b: "Citation",
    body: "Being named isn't being linked as a source.",
    image: `${IMG}/confused-magnifying-glass.webp`,
    alt: "Person inspecting a screen through a magnifying glass",
  },
  {
    a: "AI Overview",
    b: "AI-generated answer",
    body: "One is a named Google feature; the other is a general idea.",
    image: `${IMG}/confused-magnifying-glass.webp`,
    alt: "Person inspecting a screen through a magnifying glass",
  },
  {
    a: "RAG",
    b: "Fine-tuning",
    body: "Looking things up at answer time isn't retraining the model.",
    image: `${IMG}/confused-rag-fine-tuning.webp`,
    alt: "Person working at a monitor showing a world map and charts",
  },
  {
    a: "Semantic HTML",
    b: "Semantic search",
    body: "Page structure isn't meaning-based retrieval.",
    image: `${IMG}/confused-semantic-html-search.webp`,
    alt: "Hands typing on a laptop with a search bar on screen",
  },
];

function TermLink({ term }: { term: string }) {
  return (
    <a
      href={`#${termId(term)}`}
      className="underline-offset-4 transition-colors hover:text-[#5BE3D6] hover:underline"
    >
      {term}
    </a>
  );
}

/** Section — COMMONLY CONFUSED (Six pairs people mix up) */
export default function CommonlyConfused() {
  return (
    <section
      id="commonly-confused"
      className="w-full scroll-mt-24 bg-[#062A2E] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          tone="dark"
          eyebrow="Commonly confused"
          lines={["Six pairs people mix up"]}
          lead="Mixing these up leads to wrong conclusions, especially in reports."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-[64px] xl:grid-cols-3">
          {PAIRS.map((p, i) => (
            <li key={`${p.a}-${p.b}`}>
              <Reveal delay={(i % 3) * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#0F363A]">
                  <div className="relative aspect-[398/224] w-full">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1280px) 398px, (min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 px-6 pb-7 pt-6">
                    <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[19px] font-bold leading-[25.95px] text-white">
                      <TermLink term={p.a} />
                      <span className="inline-flex h-6 items-center rounded-full border border-[#00C8B8]/50 px-2 text-[11px] font-bold uppercase tracking-[0.04em] text-[#5BE3D6]">
                        vs
                      </span>
                      <TermLink term={p.b} />
                    </h3>
                    <p className="mt-3 text-[15px] leading-6 text-[#B9CFD0]">
                      {p.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
