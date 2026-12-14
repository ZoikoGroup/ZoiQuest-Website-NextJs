import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 08 — The honest default (A big number is not a complete one.) */
export default function HonestDefaultBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A3A40] py-20 lg:min-h-[485px] lg:py-[114px]">
      <Image
        src="/images/quality-limitations/honest-default-bg.png"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.90) 0%, rgba(7, 40, 44, 0.50) 100%)",
        }}
      />

      <div className={`${CONTAINER} relative`}>
        <Reveal>
          <div className="max-w-[633px]">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#8FE0D6]">The honest default</span>
            </p>
            <SplitText
              as="h2"
              lines={["A big number is not a complete", "one."]}
              className="mt-3.5 text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-[44px] sm:leading-[47.52px]"
            />
            <p className="mt-4 max-w-[605px] text-[17px] leading-[27.2px] text-[#CFE7E4]">
              A large record count can look like thoroughness while hiding real
              gaps. ZoiQuest is being built to report completeness against an
              intended scope — and to show what was not assessed, rather than
              let volume stand in for coverage.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
