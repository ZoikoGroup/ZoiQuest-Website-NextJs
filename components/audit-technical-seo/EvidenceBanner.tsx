import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

/** Section 19 — Evidence over hype (full-bleed image banner) */
export default function EvidenceBanner() {
  return (
    <section className="relative flex min-h-[400px] w-full items-center overflow-hidden bg-[#0A3A40] lg:min-h-[441px]">
      <Image
        src="/images/audit-technical-seo/banner-evidence-over-hype.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#07343A]/90 via-[#07343A]/75 to-[#07343A]/50"
      />

      <Reveal className="relative z-10 w-full">
        <div className={`${CONTAINER} py-16`}>
          <div className="flex max-w-[760px] flex-col gap-4">
            <Eyebrow tone="dark">Evidence over hype</Eyebrow>
            <SplitText
              as="h2"
              text="Fix the link that's actually broken."
              className="text-3xl font-bold leading-[1.12] tracking-[-0.016em] text-white sm:text-5xl sm:leading-[54px] lg:[&>span]:whitespace-nowrap"
            />
            <p className="max-w-[650px] text-base leading-[26px] text-[#CFE7E4]">
              We keep crawl, index, render and rank distinct, separate an
              observation from an engine&apos;s verdict, and triage by impact
              and confidence — with &quot;not evaluated&quot; instead of a false
              green.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
