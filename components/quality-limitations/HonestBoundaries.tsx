import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const ROLES = [
  {
    image: "/images/quality-limitations/decision-analyst.png",
    alt: "An analyst weighing a metric",
    caption: "Analysts weigh a metric against its stated limits",
  },
  {
    image: "/images/quality-limitations/decision-buyer.png",
    alt: "A buyer evaluating fitness for purpose",
    caption: "Buyers judge fitness for their stated purpose",
  },
  {
    image: "/images/quality-limitations/decision-reviewer.png",
    alt: "A reviewer checking comparability",
    caption: "Reviewers confirm two figures are comparable",
  },
];

/** Section 11 — Limits teams can act on (Honest boundaries make better decisions) */
export default function HonestBoundaries() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="text-[13px] font-bold uppercase leading-[20.8px] tracking-[0.08em] text-[#0A6B66]">
              / Limits teams can act on
            </p>
            <SplitText
              as="h2"
              lines={["Honest boundaries make better", "decisions"]}
              className="mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-5xl sm:leading-[51.84px]"
            />
            <p className="mt-4 max-w-[675px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              When a measurement’s limits are visible, the people relying on it
              — analysts, buyers and reviewers — can weigh it correctly instead
              of over- trusting a number.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-3">
          {ROLES.map((item, idx) => (
            <Reveal key={item.caption} delay={idx * 75}>
              <figure className="relative h-[222px] w-full overflow-hidden rounded-[16px] border border-[#DCE8E8] bg-[#F4F8F8]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 401px, 100vw"
                  className="object-cover"
                />
                <figcaption
                  className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-6 text-[13px] font-semibold leading-[20.8px] text-white"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(7, 40, 44, 0) 0%, rgba(7, 40, 44, 0.76) 100%)",
                  }}
                >
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
