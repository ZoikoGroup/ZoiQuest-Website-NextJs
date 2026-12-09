import { Reveal } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

/** Section 06 — Evidence over a badge (Quality isn't one number...) */
export default function EvidenceOverBadge() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="mx-auto flex max-w-[1000px] flex-col items-center text-center">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">Evidence over a badge</span>
            </p>

            <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0C2E30] sm:text-5xl lg:text-[54px] lg:leading-[58.32px]">
              Quality isn’t{" "}
              <span className="text-[#0A6B66]">one number</span>. It’s a set of
              <br className="hidden xl:inline" />{" "}
              <span className="text-[#0A6B66]">boundaries</span> you can read.
            </h2>

            <p className="mt-4 max-w-[910px] text-[17px] leading-[27.2px] text-[#51696B]">
              A single quality percentage conceals the source, method and scope
              that produced it — and implies an accuracy nobody validated. So
              there isn’t one: accuracy needs a reference truth set,
              completeness is measured against scope not volume, and any
              confidence figure carries its method, denominator and version.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
