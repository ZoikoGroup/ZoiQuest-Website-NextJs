import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

type PillTone = "allow" | "restrict" | "review" | "deny" | "unknown";

const PILL_STYLES: Record<PillTone, string> = {
  allow: "bg-[#E2F7F4] text-[#0A6B66]",
  restrict: "bg-[#FFF4D6] text-[#7A5A00]",
  review: "bg-[#CDEFEA] text-[#10535A]",
  deny: "bg-[#FCEDE4] text-[#8A3A12]",
  unknown: "bg-[#F4F8F8] text-[#51696B]",
};

const EXAMPLES: {
  use: string;
  outcome: string;
  tone: PillTone;
  why: string;
}[] = [
  {
    use: "View a dashboard inside your tenant",
    outcome: "Allow (conditional)",
    tone: "allow",
    why: "Covered by your subscription terms, if each source permits display.",
  },
  {
    use: "Quote a figure in an internal deck",
    outcome: "Restrict",
    tone: "restrict",
    why: "May need attribution and internal-only use.",
  },
  {
    use: "Share an export with a partner",
    outcome: "Review",
    tone: "review",
    why: "Every source in the export must allow third-party recipients.",
  },
  {
    use: "Train a model on exported data",
    outcome: "Review",
    tone: "review",
    why: "Training is a separate right from viewing or retrieval.",
  },
  {
    use: "Republish raw source data publicly",
    outcome: "Deny (typical)",
    tone: "deny",
    why: "Being publicly visible doesn't give the right to redistribute.",
  },
  {
    use: "Use a source with no verified grant",
    outcome: "Unknown",
    tone: "unknown",
    why: "Treated as not permitted until counsel reviews it.",
  },
];

/** Section 06 — Synthetic examples (How common uses might be treated) */
export default function ExamplesTable() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="max-w-[920px]">
            <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
              / Synthetic examples
            </p>

            <SplitText
              as="h2"
              text="How common uses might be treated"
              className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-5xl sm:leading-[53.76px]"
            />

            <p className="mt-4 text-[14.5px] leading-[24px] tracking-[-0.015em] text-[#51696B] min-[1400px]:text-[16.5px] min-[1400px]:leading-[28.05px] min-[1400px]:tracking-[-0.01em]">
              <span className="lg:whitespace-nowrap">
                These examples are illustrations, not a rights assessment for
                your data. The real outcome depends on
              </span>
              <br className="hidden lg:inline" /> the specific source and grant.
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-12 overflow-x-auto rounded-[20px] border border-[#E3ECEC] bg-white lg:mt-[64px]">
            <table className="w-full min-w-[780px] border-collapse text-left lg:min-w-0">
              <thead>
                <tr className="bg-[#F4F8F8] text-[14px] font-bold leading-[21.7px] text-[#51696B]">
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] lg:w-[34%]">
                    Example use
                  </th>
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] lg:w-[20%]">
                    Likely outcome
                  </th>
                  <th className="border-b border-[#E3ECEC] px-[22px] py-[18px] lg:w-[46%]">
                    Why
                  </th>
                </tr>
              </thead>

              <tbody className="text-[14px] leading-[22px] min-[1400px]:text-[15px] min-[1400px]:leading-[23.25px]">
                {EXAMPLES.map((row, idx) => {
                  const isLast = idx === EXAMPLES.length - 1;
                  const border = isLast ? "" : "border-b border-[#E3ECEC]";
                  return (
                    <tr key={row.use} className={border}>
                      <td className="px-[22px] py-[17px] font-bold text-[#0C2E30]">
                        {row.use}
                      </td>
                      <td className="px-[22px] py-[15px]">
                        <span
                          className={`inline-flex h-[27px] items-center rounded-full px-2.5 text-[13px] font-bold leading-[20.15px] ${PILL_STYLES[row.tone]}`}
                        >
                          {row.outcome}
                        </span>
                      </td>
                      <td className="px-[22px] py-[17px] text-[#51696B]">
                        {row.why}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
