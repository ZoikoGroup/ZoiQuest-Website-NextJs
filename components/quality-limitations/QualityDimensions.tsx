import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DIMENSIONS = [
  {
    num: "01",
    icon: "/images/quality-limitations/icons/dim-accuracy.svg",
    title: "Accuracy",
    description:
      "How close an observation is to a verified reference — established with a truth set, not asserted.",
  },
  {
    num: "02",
    icon: "/images/quality-limitations/icons/dim-completeness.svg",
    title: "Completeness",
    description:
      "How much of the intended scope is actually covered — measured against that scope, not record volume.",
  },
  {
    num: "03",
    icon: "/images/quality-limitations/icons/dim-currentness.svg",
    title: "Currentness",
    description:
      "How recent the observation is, always stated as of a specific date rather than a vague “live.”",
  },
  {
    num: "04",
    icon: "/images/quality-limitations/icons/dim-consistency.svg",
    title: "Consistency",
    description:
      "Whether the method stays stable across the data, so differences reflect the world, not the measure.",
  },
  {
    num: "05",
    icon: "/images/quality-limitations/icons/dim-representativeness.svg",
    title: "Representativeness",
    description:
      "Whether the sample reflects what it claims to — and is labeled sample-bound where it doesn’t.",
  },
  {
    num: "06",
    icon: "/images/quality-limitations/icons/dim-traceability.svg",
    title: "Traceability",
    description:
      "Whether a value can be traced back to its source family and method version.",
  },
];

/** Section 04 — The quality dimensions */
export default function QualityDimensions() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col">
            <p className="text-[14px] font-semibold leading-[22.4px]">
              <span className="text-[#00C8B8]">/ </span>
              <span className="text-[#0A6B66]">The quality dimensions</span>
            </p>
            <SplitText
              as="h2"
              text="Quality is several things, read separately"
              className="mt-[15px] text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[770px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              A single percentage hides more than it shows. Each dimension
              answers a different question — and each is reported on its own.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 lg:mt-16">
          {DIMENSIONS.map((dim, idx) => (
            <Reveal key={dim.num} delay={idx * 55}>
              <div
                className={`flex flex-col gap-4 py-[30px] sm:flex-row sm:items-start sm:gap-9 ${
                  idx < DIMENSIONS.length - 1
                    ? "border-b border-[#DCE8E8]"
                    : ""
                }`}
              >
                <span
                  className="w-[130px] shrink-0 text-[52px] font-extrabold leading-none tracking-[-0.03em] text-[#E2F7F4] sm:text-[66px]"
                  style={{ WebkitTextStroke: "1.4px #0A6B66" }}
                >
                  {dim.num}
                </span>

                <div className="flex flex-col">
                  <div className="flex items-center gap-3">
                    <Image
                      src={dim.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px] shrink-0"
                    />
                    <h3 className="text-[23px] font-bold leading-[24.84px] tracking-[-0.018em] text-[#0C2E30]">
                      {dim.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 max-w-[760px] text-[16px] leading-[25.6px] text-[#284648]">
                    {dim.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
