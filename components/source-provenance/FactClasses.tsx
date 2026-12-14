import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CLASSES = [
  {
    image: "/images/source-provenance/fact-observation.png",
    icon: "/images/source-provenance/icons/fact-observation.svg",
    title: "Observation",
    description: "Something directly seen — the firmest kind of evidence.",
  },
  {
    image: "/images/source-provenance/fact-derivation.png",
    icon: "/images/source-provenance/icons/fact-derivation.svg",
    title: "Derivation",
    description: "A value computed from observations, with its method shown.",
  },
  {
    image: "/images/source-provenance/fact-assumption.png",
    icon: "/images/source-provenance/icons/fact-assumption.svg",
    title: "Assumption",
    description: "A stated premise where evidence is incomplete.",
  },
  {
    image: "/images/source-provenance/fact-inference.png",
    icon: "/images/source-provenance/icons/fact-inference.svg",
    title: "Inference",
    description: "A model’s estimate — labeled, never shown as observed.",
  },
];

/** Section 11 — What kind of fact is this? (Observation, derivation, assumption, inference) */
export default function FactClasses() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">What kind of fact is this?</span>
            </p>
            <SplitText
              as="h2"
              text="Observation, derivation, assumption, inference"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-4xl lg:whitespace-nowrap lg:text-[35px] xl:text-[43px] min-[1400px]:text-5xl min-[1400px]:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[790px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A metric’s class changes how much weight it can bear. Each
              statement says which it is — and unlike surfaces aren’t compared.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {CLASSES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <article className="flex h-full min-h-[353px] flex-col overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white">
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
