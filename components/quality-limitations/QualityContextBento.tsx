import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TILES = [
  {
    image: "/images/quality-limitations/bento-validation.png",
    icon: "/images/quality-limitations/icons/bento-validation.svg",
    alt: "Validation against a reference",
    caption: "Validated against a reference set",
    gridClass: "lg:col-span-2 lg:row-span-1 h-[220px] lg:h-[178px]",
  },
  {
    image: "/images/quality-limitations/bento-coverage.png",
    icon: "/images/quality-limitations/icons/bento-coverage.svg",
    alt: "Coverage and sampling",
    caption: "Coverage & sampling stated",
    gridClass: "lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[178px]",
  },
  {
    image: "/images/quality-limitations/bento-method.png",
    icon: "/images/quality-limitations/icons/bento-method.svg",
    alt: "Method and review",
    caption: "Method versioned & reviewed",
    gridClass: "lg:col-span-1 lg:row-span-2 h-[220px] lg:h-[373px]",
  },
  {
    image: "/images/quality-limitations/bento-limitations.png",
    icon: "/images/quality-limitations/icons/bento-limitations.svg",
    alt: "Known limitations",
    caption: "Known limits written down",
    gridClass: "lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[178px]",
  },
  {
    image: "/images/quality-limitations/bento-corrections.png",
    icon: "/images/quality-limitations/icons/bento-corrections.svg",
    alt: "Corrections",
    caption: "A path to report issues",
    gridClass: "lg:col-span-1 lg:row-span-1 h-[220px] lg:h-[178px]",
  },
  {
    image: "/images/quality-limitations/bento-traceable.png",
    icon: "/images/quality-limitations/icons/bento-traceable.svg",
    alt: "Traceable to source",
    caption: "Traceable to its source",
    gridClass: "lg:col-span-2 lg:row-span-1 h-[220px] lg:h-[178px]",
  },
];

/** Section 05 — Quality, in context (Many checks behind one honest number) */
export default function QualityContextBento() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Quality, in context</span>
            </p>
            <SplitText
              as="h2"
              text="Many checks behind one honest number"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[790px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Confidence in a measurement comes from the work around it —
              validation, coverage, timing and review — not from a reassuring
              figure on its own.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-[17px] md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:grid-rows-[178px_178px_178px]">
          {TILES.map((tile, idx) => (
            <Reveal
              key={tile.caption}
              delay={idx * 65}
              className={tile.gridClass}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[16px] border border-[#DCE8E8] bg-[#F4F8F8]">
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
