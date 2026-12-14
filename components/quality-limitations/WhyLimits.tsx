import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const POINTS = [
  "Quality is whether a number is usable for a stated purpose.",
  "Source, method, scope, age and limits all shape it.",
  "Known limitations are shown, not quietly omitted.",
];

/** Section 02 — Why limits matter */
export default function WhyLimits() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[22.4px]">
                <span className="text-[#00C8B8]">/ </span>
                <span className="text-[#0A6B66]">Why limits matter</span>
              </p>
              <SplitText
                as="h2"
                lines={["A number without its", "limits can mislead"]}
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-4xl lg:text-[40px] min-[1400px]:text-5xl min-[1400px]:leading-[51.84px]"
              />
              <p className="mt-4 max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                Any measurement is only as useful as the context around it.
                Quality here isn’t a badge or a single score — it’s an honest
                account of what an observation can support, and where it stops.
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

          <Reveal delay={110}>
            <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[18px] bg-[#07282C]">
              <Image
                src="/images/quality-limitations/why-limits.png"
                alt="Reading a number with its limits"
                fill
                sizes="(min-width: 1400px) 592px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
