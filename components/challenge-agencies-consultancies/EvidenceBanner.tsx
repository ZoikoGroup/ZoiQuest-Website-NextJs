import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

/** Section 13 — Evidence over hype (Separate clients. Consistent rigor. Defensible findings.) */
export default function EvidenceBanner() {
  return (
    <section className="relative flex min-h-[400px] w-full items-center overflow-hidden bg-[#0A3A40] lg:min-h-[488px]">
      <Image
        src="/images/challenge-agencies-consultancies/banner-evidence-over-hype.webp"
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
        <div className={`${CONTAINER} py-16`}>
          <div className="flex max-w-[697px] flex-col gap-3.5">
            <Eyebrow tone="dark">Evidence over hype</Eyebrow>
            <SplitText
              as="h2"
              lines={[
                "Separate clients. Consistent rigor.",
                "Defensible findings.",
              ]}
              className="text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-white sm:text-[44px] sm:leading-[47.52px]"
            />
            <p className="max-w-[634px] text-lg leading-7 text-[#CFE7E4] sm:text-[20px] sm:leading-[32px]">
              We frame each engagement in its own context, keep clients apart by
              design, and present evidence your teams can stand behind — no
              client data, no league tables, no invented wins.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
