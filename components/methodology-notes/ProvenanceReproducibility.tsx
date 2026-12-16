import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ICON = "/images/methodology-notes/icons/";

const PROVENANCE_STEPS = [
  {
    step: "01",
    title: "Source",
    description: "With version and rights.",
    icon: "prov-source.svg",
    highlighted: false,
  },
  {
    step: "02",
    title: "Collection",
    description: "Dates, tools and settings.",
    icon: "prov-collection.svg",
    highlighted: false,
  },
  {
    step: "03",
    title: "Processing",
    description: "Every cleaning step.",
    icon: "prov-processing.svg",
    highlighted: false,
  },
  {
    step: "04",
    title: "Analysis",
    description: "Methods and assumptions.",
    icon: "prov-analysis.svg",
    highlighted: false,
  },
  {
    step: "05",
    title: "Publication",
    description: "Fixed version and owner.",
    icon: "prov-publication.svg",
    highlighted: true,
  },
] as const;

export default function ProvenanceReproducibility() {
  return (
    <section className="w-full bg-[#07282C] py-20 text-white lg:py-24">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <p className="text-sm font-bold leading-[22.4px] text-[#00C8B8]">
              / Provenance &amp; reproducibility
            </p>
          </Reveal>
          <h2 className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-white sm:text-5xl sm:leading-[51.84px]">
            <SplitText text="A clear trail from source to result" />
          </h2>
          <Reveal delay={120}>
            <p className="mt-4 text-base leading-[1.6] text-[#C9DADB]">
              Each step is recorded, based on the W3C PROV-O provenance model,
              so others can follow it. Nothing is called &ldquo;reproducible&rdquo;
              until someone has actually re-run it.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROVENANCE_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 65}>
              <article
                className={`flex h-full flex-col rounded-[16px] border p-6 ${
                  item.highlighted
                    ? "border-[#17727B] bg-[#10535A]"
                    : "border-[#1E4448] bg-[#133236]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-[10px] ${
                      item.highlighted ? "bg-[#00C8B8]/20" : "bg-[#1B4A4F]"
                    }`}
                  >
                    <Image
                      src={`${ICON}${item.icon}`}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px]"
                      aria-hidden="true"
                    />
                  </div>
                  <span
                    className={`text-xs font-bold tracking-[0.06em] ${
                      item.highlighted ? "text-[#C5EAEF]" : "text-[#7A9C9F]"
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-[1.55] ${
                    item.highlighted ? "text-[#DCE6E7]" : "text-[#B4CACD]"
                  }`}
                >
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
