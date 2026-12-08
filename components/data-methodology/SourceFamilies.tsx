import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SOURCES = [
  {
    image: "/images/data-methodology/source-public.png",
    title: "Publicly eligible source",
    claim:
      "Only if the owner verifies collection rights, context and approved redistribution.",
    limit: "Reachable is not licensed.",
  },
  {
    image: "/images/data-methodology/source-licensed.png",
    title: "Licensed external provider",
    claim:
      "Describe the provider family and permitted data category after legal clearance.",
    limit: "No brand, feed sample or coverage is inferred.",
  },
  {
    image: "/images/data-methodology/source-customer.png",
    title: "Customer-connected, first-party",
    claim: "A general process explanation, using a specimen only.",
    limit: "Purpose-bound consent. Never real tenant values.",
  },
  {
    image: "/images/data-methodology/source-search-ai.png",
    title: "Search and AI observations",
    claim:
      "Explain surface, query, language, time and sampling, where the method is known.",
    limit: "A prompt sample is not all AI answers. A mention is not a citation.",
  },
  {
    image: "/images/data-methodology/source-model.png",
    title: "Model-derived estimate",
    claim:
      "Label it as inference, with model version, validation and uncertainty.",
    limit: "Never presented as a directly verified fact.",
  },
  {
    image: "/images/data-methodology/source-human.png",
    title: "Human-reviewed evidence",
    claim: "Describe the review principle, conflict resolution and corrections.",
    limit: "No claim of complete manual verification without proof.",
  },
];

/** Section 06 — Source families (Five kinds of evidence, each with its own limit) */
export default function SourceFamilies() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
              / Source families
            </p>
            <SplitText
              as="h2"
              text="Five kinds of evidence, each with its own limit"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="mt-[15px] max-w-[680px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Being publicly reachable never means being licensed for bulk
              extraction.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {SOURCES.map((source, idx) => (
            <Reveal key={source.title} delay={idx * 65}>
              <article className="flex h-full min-h-[433px] flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[398/190] w-full overflow-hidden bg-linear-to-br from-[#0F5058] to-[#07282C]">
                  <Image
                    src={source.image}
                    alt={source.title}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {source.title}
                  </h3>

                  <div className="mt-2.5">
                    <p className="text-[11px] font-bold uppercase leading-[17.6px] tracking-[0.08em] text-[#0A766F]">
                      May the public page claim?
                    </p>
                    <p className="mt-0.5 text-[15px] leading-6 text-[#4A5F62]">
                      {source.claim}
                    </p>
                  </div>

                  <div className="mt-auto border-t border-dashed border-[#DCE8E8] pt-2.5">
                    <p className="text-[11px] font-bold uppercase leading-[17.6px] tracking-[0.08em] text-[#B0463F]">
                      Limit
                    </p>
                    <p className="mt-0.5 text-[15px] leading-6 text-[#4A5F62]">
                      {source.limit}
                    </p>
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
