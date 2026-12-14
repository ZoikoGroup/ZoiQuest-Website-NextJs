import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

/** Section 13 — Evidence over hype (Know what to work on — and why.) */
export default function EvidenceBanner() {
  return (
    <section className="relative flex min-h-[400px] w-full items-center overflow-hidden bg-[#0A3A40] lg:min-h-[488.1px]">
      <Image
        src="/images/seo-content-teams/banner-evidence-over-hype.png"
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
              lines={["Know what to work on — and", "why."]}
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-[44px] sm:leading-[47.52px]"
            />
            <p className="max-w-[634px] text-[17px] leading-[27.2px] text-[#CFE7E4]">
              We connect intent, performance, technical and AI signals into one
              evidenced
              <br className="hidden md:inline" /> view, so you brief the right
              work for the right reason — with editorial judgment
              <br className="hidden md:inline" /> firmly in the loop.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
