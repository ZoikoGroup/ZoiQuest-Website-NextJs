import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TILES = [
  {
    image: "/images/source-provenance/bento-surfaces.png",
    icon: "/images/source-provenance/icons/bento-surfaces.svg",
    alt: "Search and data surfaces",
    caption: "Observed search & answer surfaces",
    spanClass: "md:col-span-6 lg:col-span-6",
  },
  {
    image: "/images/source-provenance/bento-rights.png",
    icon: "/images/source-provenance/icons/bento-rights.svg",
    alt: "Licensing and rights",
    caption: "Rights checked before use",
    spanClass: "md:col-span-3 lg:col-span-3",
  },
  {
    image: "/images/source-provenance/bento-review.png",
    icon: "/images/source-provenance/icons/bento-review.svg",
    alt: "Review and sign-off",
    caption: "Human review & sign-off",
    spanClass: "md:col-span-3 lg:col-span-3",
  },
  {
    image: "/images/source-provenance/bento-private.png",
    icon: "/images/source-provenance/icons/bento-private.svg",
    alt: "Public-safe disclosure",
    caption: "Private inputs kept out",
    spanClass: "md:col-span-3 lg:col-span-3",
  },
  {
    image: "/images/source-provenance/bento-lineage.png",
    icon: "/images/source-provenance/icons/bento-lineage.svg",
    alt: "Traceable lineage",
    caption: "A lineage you can follow",
    spanClass: "md:col-span-3 lg:col-span-3",
  },
  {
    image: "/images/source-provenance/bento-timestamps.png",
    icon: "/images/source-provenance/icons/bento-timestamps.svg",
    alt: "Timestamps and freshness",
    caption: "Independent timestamps",
    spanClass: "md:col-span-6 lg:col-span-6",
  },
];

/** Section 05 — The evidence behind the evidence (Bento grid) */
export default function EvidenceBento() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">
                The evidence behind the evidence
              </span>
            </p>
            <SplitText
              as="h2"
              text="Many sources, one disciplined record"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[762px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Discovery intelligence draws on very different kinds of material —
              each observed, attributed and bounded. The record is what makes
              them trustworthy together.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3.5 md:grid-cols-12 lg:mt-16">
          {TILES.map((tile, idx) => (
            <Reveal
              key={tile.caption}
              delay={idx * 65}
              className={tile.spanClass}
            >
              <div className="relative h-[314px] w-full overflow-hidden rounded-[16px] border border-[#DCE8E8] bg-[#F4F8F8]">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 38%, rgba(7, 40, 44, 0.68) 100%)",
                  }}
                />
                <span className="absolute left-3.5 top-3.5 flex size-[34px] items-center justify-center rounded-[9px] bg-[#07282C]/60 backdrop-blur-[6px]">
                  <Image
                    src={tile.icon}
                    alt=""
                    width={17}
                    height={17}
                    unoptimized
                    className="size-[17px]"
                  />
                </span>
                <p className="absolute bottom-3.5 left-3.5 right-3.5 text-[12.5px] font-semibold leading-[16.25px] text-white drop-shadow-[0_2px_10px_rgba(7,40,44,0.6)]">
                  {tile.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
