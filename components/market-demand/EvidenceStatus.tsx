import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/market-demand/";

const EVIDENCE_STATES = [
  {
    title: "Observed",
    text: "Eligible, rights-cleared, with method and scope.",
    borderClass: "border-[#00C8B8] border-t-4",
  },
  {
    title: "Estimated",
    text: "A model quantity. Labelled as an estimate.",
    borderClass: "border-[#F2B84B] border-t-4",
  },
  {
    title: "Forecast",
    text: "A projection with horizon and uncertainty.",
    borderClass: "border-[#8AA6F2] border-dashed",
  },
  {
    title: "Partial or sparse",
    text: "Coverage too thin for a general conclusion.",
    borderClass: "border-[#F2B84B] border-t-4 border-dashed",
  },
  {
    title: "Stale or revised",
    text: "Timestamp, method version and restatement shown.",
    borderClass: "border-[#F2B84B] border-t-4 border-dashed",
  },
  {
    title: "Observed zero",
    text: "Zero only with a full source and proof.",
    borderClass: "border-[#10535A] border-t-4",
  },
  {
    title: "Not measurable",
    text: "N/A with a reason. Never zero.",
    borderClass: "border-[#9AA9AB] border-t-4",
  },
  {
    title: "Restricted",
    text: "Not permitted. No raw identifiers.",
    borderClass: "border-[#9AA9AB] border-t-4",
  },
];

/** Section 6 — Evidence status (Eight states, each with its own visible rule) */
export default function EvidenceStatus() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / Evidence status
              </p>
              <SplitText
                as="h2"
                text="Eight states, each with its own visible rule"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>
            <p className="max-w-[520px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px] lg:flex-1">
              Status is shown with the figure, never hidden in a footnote.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {EVIDENCE_STATES.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 60}>
              <article
                className={`flex h-full min-h-[129px] flex-col gap-2 rounded-[20px] border bg-white p-[22px] ${item.borderClass}`}
              >
                <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-6 text-[#4A5F62]">
                  {item.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <div className="relative mt-12 h-[240px] overflow-hidden rounded-[28px] bg-[#0B3D44] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[354px] lg:mt-16">
            <Image
              src={`${IMG}status-shopper-browsing.webp`}
              alt="Shopper browsing in store"
              fill
              sizes="(max-width: 1440px) 100vw, 1240px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
