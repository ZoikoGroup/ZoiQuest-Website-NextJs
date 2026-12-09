import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ANATOMY_ITEMS = [
  "A statement you can cite by version.",
  "A rights basis and metric class, shown plainly.",
  "Limitations and right-to-show attached, not buried.",
];

/** Section 08 — Designed to be challenged (The anatomy of an evidence card) */
export default function CardAnatomy() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative aspect-[592/346] w-full overflow-hidden rounded-[14px] bg-white shadow-[0_20px_50px_0_rgba(7,40,44,0.06)]">
              <Image
                src="/images/source-provenance/anatomy-card.png"
                alt="Specimen anatomy of an evidence card"
                fill
                sizes="(min-width: 1400px) 592px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[22.4px]">
                <span className="text-[#00C8B8]">/ </span>
                <span className="text-[#0A6B66]">Designed to be challenged</span>
              </p>
              <SplitText
                as="h2"
                lines={["The anatomy of an", "evidence card"]}
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-4xl lg:text-[40px] min-[1400px]:text-5xl min-[1400px]:leading-[51.84px]"
              />
              <p className="mt-4 max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                A specimen card — no real values. Each field exists so a reader
                can question the claim: what it rests on, when it was seen, how
                it was produced and what it can’t show.
              </p>

              <ul className="mt-9 flex flex-col gap-3.5">
                {ANATOMY_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Image
                      src="/images/source-provenance/icons/check-teal.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="size-5 shrink-0"
                    />
                    <span className="text-[15.5px] leading-[24.8px] text-[#284648]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
