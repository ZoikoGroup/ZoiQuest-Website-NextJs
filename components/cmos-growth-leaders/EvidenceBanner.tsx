import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

/** Section 12 — Evidence over hype (Decisions you can defend in any room.) */
export default function EvidenceBanner() {
  return (
    <section className="relative flex min-h-[400px] w-full items-center overflow-hidden bg-[#0A3A40] lg:min-h-[488.15px]">
      <Image
        src="/images/cmos-growth-leaders/banner-evidence-over-hype.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(7, 40, 44, 0.9) 0%, rgba(7, 40, 44, 0.5) 100%)",
        }}
      />

      <Reveal className="relative z-10 w-full">
        <div className={`${CONTAINER} py-16 lg:pb-[128px] lg:pt-[130.5px]`}>
          <div className="flex max-w-[697px] flex-col gap-[14px]">
            <Eyebrow tone="dark">Evidence over hype</Eyebrow>
            <SplitText
              as="h2"
              lines={["Decisions you can defend in any", "room."]}
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-[44px] sm:leading-[47.52px]"
            />
            <p className="max-w-[660px] text-[17px] leading-[27.2px] text-[#CFE7E4]">
              We connect search and AI discovery, show the evidence and its
              limits, and
              <br className="hidden md:inline" /> keep signals distinct from ROI
              — so your priorities hold up with the team and the
              <br className="hidden md:inline" /> board.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
