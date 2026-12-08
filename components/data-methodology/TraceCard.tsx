import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const TRACE_ITEMS = [
  "Source family and collection date",
  "Original unit, before any change",
  "Method revision applied",
  "Exclusions and why",
];

/** Section 13 — Trace card (Every specimen can be traced to its source) */
export default function TraceCard() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[588/440] w-full overflow-hidden rounded-[32px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)]">
              <Image
                src="/images/data-methodology/trace-whiteboard.png"
                alt="Whiteboard planning"
                fill
                sizes="(min-width: 1400px) 588px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / A trace card
              </p>
              <SplitText
                as="h2"
                lines={["Every specimen can be", "traced to its source"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[535px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                A specimen card shows the source, the original unit, the method
                revision and the exclusions. Public examples use synthetic data
                and no private identifiers.
              </p>

              <ul className="mt-8 flex flex-col gap-2.5">
                {TRACE_ITEMS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Image
                      src="/images/data-methodology/icons/trace-bullet.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px] shrink-0"
                    />
                    <span className="text-[16px] leading-[20.4px] text-[#07282C]">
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
