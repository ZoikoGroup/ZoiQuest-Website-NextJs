import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const POINTS = [
  "The chain reads as structured text, not only a diagram.",
  "Complexity opens through accessible disclosure buttons.",
  "Every control is reachable and operable by keyboard.",
  "All limitations survive 200% zoom and 320px width.",
];

/** Section 16 — Readable by everyone (A chain anyone can follow) */
export default function ReadableByEveryone() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[18px] bg-[#07282C]">
              <Image
                src="/images/source-provenance/accessible-chain.png"
                alt="An accessible evidence chain"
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
                <span className="text-[#0A6B66]">Readable by everyone</span>
              </p>
              <SplitText
                as="h2"
                text="A chain anyone can follow"
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
              />
              <p className="mt-4 max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                A lineage diagram is useless if only some readers can parse it.
                The evidence chain is carried in text and structure, not
                pictures alone — so keyboard, mobile and high-zoom readers get
                the same facts and the same limits.
              </p>

              <ul className="mt-9 flex flex-col gap-3.5">
                {POINTS.map((item) => (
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
