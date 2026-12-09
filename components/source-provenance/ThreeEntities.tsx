import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ENTITIES = [
  {
    image: "/images/source-provenance/entity-citation.png",
    icon: "/images/source-provenance/icons/entity-citation.svg",
    title: "External citation",
    description:
      "A reference seen in a source — e.g. a URL cited in an AI answer.",
  },
  {
    image: "/images/source-provenance/entity-origin.png",
    icon: "/images/source-provenance/icons/entity-origin.svg",
    title: "Acquisition origin",
    description:
      "The feed or method through which data was actually obtained.",
  },
  {
    image: "/images/source-provenance/entity-claim.png",
    icon: "/images/source-provenance/icons/entity-claim.svg",
    title: "Output claim",
    description: "The public statement ZoiQuest makes from the evidence.",
  },
  {
    image: "/images/source-provenance/entity-link.png",
    icon: "/images/source-provenance/icons/entity-link.svg",
    title: "The link between",
    description: "How the claim relates to its evidence, stated explicitly.",
  },
];

/** Section 07 — Three entities, never merged */
export default function ThreeEntities() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Three entities, never merged</span>
            </p>
            <SplitText
              as="h2"
              text="Citation, origin and claim are different"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[730px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A quoted page, an acquisition source and a published statement can
              be three separate things. Collapsing them is how provenance
              quietly breaks.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {ENTITIES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <article className="flex h-full min-h-[344px] flex-col overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white">
                <div className="relative aspect-[292/200] w-full overflow-hidden bg-[#F4F8F8]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 294px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-3.5 left-3.5 flex size-11 items-center justify-center rounded-[12px] bg-white shadow-[0_6px_16px_0_rgba(7,40,44,0.12)]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={21}
                      height={21}
                      unoptimized
                      className="size-[21px]"
                    />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-[22px] pb-7 pt-7">
                  <h3 className="text-[19px] font-bold leading-[20.52px] tracking-[-0.018em] text-[#0C2E30]">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[23.25px] text-[#51696B]">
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
