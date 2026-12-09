import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PROMISE_POINTS = [
  "Direction is declared per interface, with evidence.",
  "No blanket bidirectional claim without schema and rights.",
  "Data class and transfer restrictions travel with it.",
  "If OAuth is used, it follows current security guidance.",
];

/** Section 09 — A precise promise (“Reads from,” not “syncs everything”) */
export default function PrecisePromise() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative aspect-[592/444] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/integration-catalog/precise-direction.png"
                alt="Precise direction and data rights"
                fill
                sizes="(min-width: 1280px) 592px, (min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[22.4px]">
                <span className="text-[#00C8B8]">/ </span>
                <span className="text-[#0A6B66]">A precise promise</span>
              </p>

              <SplitText
                as="h2"
                lines={["“Reads from,” not “syncs", "everything”"]}
                className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
              />

              <p className="mt-[15px] max-w-[592px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                Direction is where integrations quietly overpromise. A listing
                states exactly what it reads and from which verified source, for
                which data class — rather than implying a blanket two-way sync
                nobody signed off.
              </p>

              <ul className="mt-9 flex flex-col gap-[14px]">
                {PROMISE_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Image
                      src="/images/integration-catalog/icons/check-teal.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-[2px] size-5 shrink-0"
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
