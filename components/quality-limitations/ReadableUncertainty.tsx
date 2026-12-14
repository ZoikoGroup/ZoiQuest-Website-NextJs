import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const POINTS = [
  "Uncertainty is expressed in words, not color alone.",
  "Charts always have a concise text alternative.",
  "Every control works by keyboard, in any locale.",
  "All limitations survive 200% zoom and 320px width.",
];

/** Section 14 — Readable by everyone (Uncertainty you can read without color) */
export default function ReadableUncertainty() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[18px] bg-[#07282C]">
              <Image
                src="/images/quality-limitations/readable-uncertainty.png"
                alt="Reading uncertainty without color"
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
                lines={["Uncertainty you can read", "without color"]}
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-4xl lg:text-[40px] min-[1400px]:text-5xl min-[1400px]:leading-[51.84px]"
              />
              <p className="mt-4 max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                Quality and uncertainty are often shown only as red-amber-green
                or dense charts — which fails many readers. The limits here are
                carried in plain, structured text, so everyone gets the same
                caveats.
              </p>

              <ul className="mt-9 flex flex-col gap-3.5">
                {POINTS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Image
                      src="/images/quality-limitations/icons/check-teal.svg"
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
