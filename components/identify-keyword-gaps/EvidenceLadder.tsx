import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const BOUNDARY_PILLS = [
  "Licensed",
  "Public",
  "Consented private",
  "Restricted",
];

const LADDER = [
  {
    num: "1",
    title: "Observed",
    description:
      "Seen directly in a dated sample, with its source family and last-observed date.",
    badge: "Strongest",
    widthClass: "w-full",
    dashed: false,
    numBg: "bg-[#10535A]",
  },
  {
    num: "2",
    title: "Estimated",
    description:
      "Modeled by a provider, with a published method. Not observed demand.",
    badge: "Labelled",
    widthClass: "w-full min-[1400px]:w-[548px]",
    dashed: false,
    numBg: "bg-[#10535A]",
  },
  {
    num: "3",
    title: "Forecast",
    description: "A projection with assumptions stated. Never a promise.",
    badge: "Cautious",
    widthClass: "w-full min-[1400px]:w-[520px]",
    dashed: false,
    numBg: "bg-[#10535A]",
  },
  {
    num: "4",
    title: "Unknown",
    description:
      "Not sampled, not accessible or anonymized. Never shown as zero.",
    badge: "Honest",
    widthClass: "w-full min-[1400px]:w-[492px]",
    dashed: true,
    numBg: "bg-[#9AA9AB]",
  },
];

/** Section 09 — EVIDENCE LADDER (Know how strong the evidence is, and whose it is) */
export default function EvidenceLadder() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-[88px]">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Evidence &amp; rights
              </p>
              <SplitText
                as="h2"
                lines={[
                  "Know how strong the",
                  "evidence is, and whose it",
                  "is",
                ]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-4xl lg:text-[38px] xl:text-[42px] min-[1400px]:text-5xl min-[1400px]:leading-[53.76px]"
              />
              <p className="mt-4 max-w-[567px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Every signal is labelled by how it was obtained and what use
                <br className="hidden min-[1400px]:inline" /> of it is allowed.
              </p>

              <div className="mt-8">
                <p className="text-[13px] font-semibold leading-[16.57px] text-[#4A5F62]">
                  Access boundaries
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {BOUNDARY_PILLS.map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-3 text-[13px] font-bold leading-[16.57px] text-[#10535A]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-[13px] leading-[19.5px] text-[#4A5F62]">
                  No tenant data appears in the public page.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex flex-col gap-3.5">
              {LADDER.map((rung) => (
                <article
                  key={rung.num}
                  className={`flex min-h-[125px] items-center gap-4 rounded-[20px] border border-[#DCE8E8] bg-white px-[25px] py-[23px] ${
                    rung.widthClass
                  } ${rung.dashed ? "border-dashed" : ""}`}
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-full text-[16px] font-bold leading-[20.4px] text-white ${rung.numBg}`}
                  >
                    {rung.num}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {rung.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-6 text-[#4A5F62]">
                      {rung.description}
                    </p>
                  </div>

                  <span className="inline-flex h-[27px] shrink-0 items-center rounded-[8px] bg-[#E0F4F1] px-2.5 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.04em] text-[#10535A]">
                    {rung.badge}
                  </span>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
