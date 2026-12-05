import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const LEVELS = [
  {
    label: "Strong",
    text: "Comparable, licensed and well-sampled.",
    className: "bg-[#00C8B8]",
  },
  {
    label: "Moderate",
    text: "Comparable, with stated gaps.",
    className: "bg-[#BFE9E3]",
  },
  {
    label: "Limited",
    text: "Partial or preliminary evidence.",
    className: "bg-[#FFF6E0]",
  },
  {
    label: "Unsupported",
    text: "No cause can be asserted.",
    className: "border border-dashed border-[#9FB6B8] bg-white",
  },
];

/** Section 09 — CONFIDENCE + STACK (Say how strong the evidence is, in words) */
export default function ConfidenceStack() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[520fr_576fr] lg:gap-16 xl:gap-[116px]">
          <Reveal>
            <div
              aria-label="Stack of evidence cards"
              className="relative mx-auto h-[380px] w-full max-w-[520px] sm:h-[420px]"
            >
              <div className="absolute left-[9.4%] right-0 top-[8px] flex h-[184px] flex-col gap-[7.36px] rounded-[24px] border border-[#DCE8E8] bg-[#E0F4F1] p-[25.68px] shadow-[0_24px_50px_0_rgba(7,40,44,0.14)]">
                <p className="text-[19.3px] font-bold leading-[24.61px] text-[#07282C]">
                  Citation
                </p>
                <p className="text-[13.8px] leading-[17.59px] text-[#4A5F62]">
                  [Source · version]
                </p>
              </div>

              <div className="absolute left-[4.7%] right-0 top-[74.2px] flex h-[201.6px] flex-col gap-[7.68px] rounded-[24px] border border-[#DCE8E8] bg-[#F2FBF9] p-[26.84px] shadow-[0_24px_50px_0_rgba(7,40,44,0.14)]">
                <p className="text-[20.2px] font-bold leading-[25.76px] text-[#07282C]">
                  Provenance
                </p>
                <p className="text-[14.4px] leading-[18.36px] text-[#4A5F62]">
                  [Collection · method]
                </p>
              </div>

              <div className="absolute left-0 right-0 top-[150px] flex h-[220px] flex-col items-start justify-end gap-2 rounded-[24px] border border-[#DCE8E8] bg-white p-7 shadow-[0_24px_50px_0_rgba(7,40,44,0.14)] sm:h-[240px]">
                <span className="absolute right-7 top-[21px] inline-flex h-[25px] items-center rounded-full border border-[#F0D58F] bg-[#FFF6E0] px-2.5 py-1 text-[12px] font-bold leading-[15.3px] text-[#8F6209]">
                  Specimen
                </span>
                <p className="text-[21px] font-bold leading-[26.77px] text-[#07282C]">
                  Evidence card
                </p>
                <p className="text-[15px] leading-[19.12px] text-[#4A5F62]">
                  Versioned, license-gated public details
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex flex-col gap-4">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Confidence
              </p>
              <SplitText
                as="h2"
                lines={["Say how strong the", "evidence is, in words"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                There is no hidden synthetic score. Confidence is described
                <br className="hidden md:inline" /> qualitatively, with the
                evidence behind it.
              </p>

              <div className="mt-2 flex flex-col gap-2.5">
                {LEVELS.map((lvl) => (
                  <div
                    key={lvl.label}
                    className={`flex flex-col gap-1 rounded-[14px] px-[18px] py-[14px] sm:flex-row sm:items-center sm:gap-4 ${lvl.className}`}
                  >
                    <span className="w-[130px] shrink-0 text-[16px] font-bold leading-[20.4px] text-[#07282C]">
                      {lvl.label}
                    </span>
                    <span className="text-[15px] leading-[19.12px] text-[#07282C]">
                      {lvl.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
