import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TERMS = [
  {
    term: "Country",
    desc: "The national market or country-code grouping that was requested.",
    not: "Do not infer: national language, legal entity or where someone lives",
  },
  {
    term: "Language",
    desc: "An explicit language variant used in the query or the content.",
    not: "Do not infer: that a language belongs to one country",
  },
  {
    term: "Locale",
    desc: "The interface and formatting context, such as en-GB.",
    not: "Do not infer: data residency, citizenship or payment market",
  },
  {
    term: "Search surface",
    desc: "A distinct search engine, results page or AI answer provider.",
    not: "Do not infer: that different providers work the same way",
  },
  {
    term: "Metric family",
    desc: "A kind of measure: rank, demand, mentions, citations or traffic.",
    not: "Do not infer: the same units or denominator across families",
  },
  {
    term: "Coverage",
    desc: "Sources, periods and territories with verified, eligible observations.",
    not: "Do not infer: universal availability or a full census",
  },
];

/** Section 03 — GLOSSARY (Six terms people mix up) */
export default function Glossary() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Scope glossary
              </p>
              <SplitText
                as="h2"
                text="Six terms people mix up"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Each term means exactly one thing on this page, and each has
                <br className="hidden md:inline" /> a mistake we guard against.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-[80px] md:grid-cols-2 lg:mt-16">
          {TERMS.map((item, i) => (
            <Reveal
              key={item.term}
              delay={(i % 2) * 70}
              className={`flex flex-col items-start border-t border-[#DCE8E8] py-[30px] ${
                i >= 4 ? "md:border-b" : ""
              } ${i === TERMS.length - 1 ? "border-b" : ""}`}
            >
              <h3 className="text-[26px] font-bold leading-[34.5px] tracking-[-0.02em] text-[#07282C] sm:text-[30px]">
                {item.term}
              </h3>
              <p className="mt-[10px] text-[15px] leading-6 text-[#4A5F62]">
                {item.desc}
              </p>
              <div className="mt-[10px] inline-flex items-start gap-2 rounded-[10px] bg-[#FBF2F2] px-3 py-2.5">
                <Image
                  src="/images/compare-countries/icons/glossary-alert.svg"
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                  className="mt-[3px] size-[14px] shrink-0"
                />
                <span className="text-[14px] leading-[21px] text-[#8C2A33]">
                  {item.not}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
