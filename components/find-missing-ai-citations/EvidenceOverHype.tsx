import Image from "next/image";

/** Section — Evidence over hype (A gap is an opportunity — not an accusation.) */
export default function EvidenceOverHype() {
  return (
    <section className="relative w-full overflow-hidden bg-[#062428]">
      <Image
        src="/images/find/13.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#041C1F]/90 via-[#06282C]/75 to-[#06282C]/55"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[112px]">
        <p className="text-xs font-medium tracking-[0.03em] text-[#17C3B2]">
          / Evidence over hype
        </p>

        <h2 className="mt-3 max-w-[680px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-5xl lg:text-[42px] lg:leading-[58px]">
          A gap is an opportunity — not an
          <br />
          accusation.
        </h2>

        <p className="mt-4 max-w-[540px] text-sm leading-[22px] text-[#9BB4B6] sm:text-[15px] sm:leading-[24px]">
          We find eligible answers where you&apos;re mentioned but not cited,
          keep sampled gaps distinct from global absence, and point to earning a
          reference honestly — never forcing one.
        </p>
      </div>
    </section>
  );
}
