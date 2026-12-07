import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

/** Section 13 — Evidence over hype (full-bleed image banner) */
export default function EvidenceBanner() {
  return (
    <section className="relative flex min-h-[420px] w-full items-center overflow-hidden bg-[#0A3A40] lg:min-h-[489px]">
      <Image
        src="/images/compare-competitors/banner-evidence-over-hype.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#07343A]/90 via-[#07343A]/80 to-[#07343A]/70"
      />

      <Reveal className="relative z-10 w-full">
        <div className={`${CONTAINER} py-16`}>
          <div className="flex max-w-[680px] flex-col gap-4">
            <Eyebrow tone="dark">Evidence over hype</Eyebrow>
            <SplitText
              as="h2"
              lines={["A fair comparison beats a", "flattering one."]}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.016em] text-white sm:text-5xl sm:leading-[54px] lg:[&>span]:whitespace-nowrap"
            />
            <p className="max-w-[640px] text-base leading-[26px] text-[#CFE7E4]">
              We build a defensible peer set, compare like with like, keep
              signal families distinct, and read the result as evidence — never
              a scoreboard with a fabricated winner.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
