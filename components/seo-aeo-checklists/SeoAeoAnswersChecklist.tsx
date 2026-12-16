import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

type AeoChecklistArea =
  | "Answers"
  | "Evidence"
  | "Experience"
  | "Providers"
  | "Measurement";

interface AeoCheckRow {
  id: string;
  area: AeoChecklistArea;
  check: string;
  whatGoodLooksLike: string;
  whatItCantPromise: string;
}

function CaveatInfoIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#E59A5A]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 7.25v3.25M8 5.25h.01"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

const AEO_CHECKLIST_ROWS: readonly AeoCheckRow[] = [
  {
    id: "AEO01",
    area: "Answers",
    check: "Direct answer",
    whatGoodLooksLike: "A short, accurate answer sits near the question.",
    whatItCantPromise: "Clarity doesn\u2019t guarantee AI inclusion.",
  },
  {
    id: "AEO02",
    area: "Answers",
    check: "Useful questions",
    whatGoodLooksLike: "Q&A is used only where it genuinely helps.",
    whatItCantPromise: "No FAQ padding or misused schema.",
  },
  {
    id: "AEO03",
    area: "Answers",
    check: "Consistent entities",
    whatGoodLooksLike:
      "Company and product facts are stated the same way everywhere.",
    whatItCantPromise: "Never invent founding dates or awards.",
  },
  {
    id: "AEO04",
    area: "Evidence",
    check: "Claim provenance",
    whatGoodLooksLike: "Key claims trace to an original, reviewed source.",
    whatItCantPromise: "No phantom citations or made-up studies.",
  },
  {
    id: "AEO05",
    area: "Evidence",
    check: "Freshness checks",
    whatGoodLooksLike: "Time-sensitive statements have a review date.",
    whatItCantPromise: "A freshness badge isn\u2019t a ranking signal.",
  },
  {
    id: "AEO06",
    area: "Evidence",
    check: "Clear scope",
    whatGoodLooksLike: "Say what something is, and what it isn\u2019t.",
    whatItCantPromise: "No vague \u201coptimize for AI\u201d claims.",
  },
  {
    id: "AEO07",
    area: "Experience",
    check: "Accessible answers",
    whatGoodLooksLike: "Real headings, tables and text for every visual.",
    whatItCantPromise: "An image-only answer card isn\u2019t enough.",
  },
  {
    id: "AEO08",
    area: "Experience",
    check: "Markup matches page",
    whatGoodLooksLike: "Metadata says the same as the visible text.",
    whatItCantPromise:
      "There\u2019s no special mandatory \u201cAI schema\u201d.",
  },
  {
    id: "AEO09",
    area: "Providers",
    check: "Google AI features",
    whatGoodLooksLike: "Follow Google\u2019s current official guidance.",
    whatItCantPromise: "No guaranteed AI Overviews placement.",
  },
  {
    id: "AEO10",
    area: "Providers",
    check: "Other answer engines",
    whatGoodLooksLike: "Follow each provider\u2019s own documented guidance.",
    whatItCantPromise: "Search bots and training bots are different.",
  },
  {
    id: "AEO11",
    area: "Measurement",
    check: "Citation vs visit",
    whatGoodLooksLike: "Count citations, linked URLs and visits separately.",
    whatItCantPromise: "Not every citation produces a click.",
  },
  {
    id: "AEO12",
    area: "Measurement",
    check: "Testing prompts",
    whatGoodLooksLike: "Treat prompt tests as samples, with uncertainty noted.",
    whatItCantPromise: "One prompt result isn\u2019t a \u201crank\u201d.",
  },
] as const;

const AEO_AREA_BADGE_CLASSES: Record<AeoChecklistArea, string> = {
  Answers: "border-[#1D5359] bg-[#10393E] text-[#7BD5CE]",
  Evidence: "border-[#1D5359] bg-[#10393E] text-[#7BD5CE]",
  Experience: "border-[#1D5359] bg-[#10393E] text-[#7BD5CE]",
  Providers: "border-[#1D5359] bg-[#10393E] text-[#7BD5CE]",
  Measurement: "border-[#1D5359] bg-[#10393E] text-[#7BD5CE]",
};

/** Section 08 — CHECKLIST 2 · ANSWERS (AEO) (Twelve checks for clear, citable answers) */
export default function SeoAeoAnswersChecklist() {
  return (
    <section
      id="aeo-checklist"
      className="w-full bg-[#062428] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,515fr)_minmax(0,555fr)] lg:gap-12">
          <div className="relative aspect-[515/305] w-full overflow-hidden rounded-[22px] bg-[#0A2E33] shadow-[0_14px_36px_rgba(0,0,0,0.28)]">
            <Image
              src="/images/seo/5.png"
              alt="Pen marking an answer sheet circle on a structured checklist form"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#00C8B8]">
              / Checklist 2 · Answers (AEO)
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[44px]">
              Twelve checks for clear,
              <br />
              citable answers
            </h2>

            <p className="mt-3.5 max-w-[520px] text-[14px] leading-[22px] text-[#9EB7B9] sm:text-[15px] sm:leading-[24px]">
              Answer clarity, evidence, accessibility, provider guidance and
              honest measurement. Clear answers help readers. They don&apos;t
              guarantee an AI will quote you.
            </p>
          </div>
        </div>

        <div className="mt-9 overflow-hidden rounded-[18px] border border-white/10 bg-[#0A2E33] shadow-[0_14px_38px_rgba(0,0,0,0.28)] lg:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10 bg-[#08272B] text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#7D979A]">
                  <th className="w-[8%] px-4 py-3.5">ID</th>
                  <th className="w-[12%] px-3 py-3.5">Area</th>
                  <th className="w-[18%] px-3 py-3.5">Check</th>
                  <th className="w-[31%] px-4 py-3.5">What good looks like</th>
                  <th className="w-[31%] px-4 py-3.5">
                    What it can&apos;t promise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07] text-[11.5px] leading-[17px]">
                {AEO_CHECKLIST_ROWS.map(
                  ({
                    id,
                    area,
                    check,
                    whatGoodLooksLike,
                    whatItCantPromise,
                  }) => (
                    <tr
                      key={id}
                      className="transition-colors hover:bg-white/[0.025]"
                    >
                      <td className="px-4 py-3 font-mono text-[11px] font-bold text-[#00C8B8]">
                        {id}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex items-center rounded-[6px] border px-2 py-0.5 text-[10px] font-semibold leading-[14px] ${AEO_AREA_BADGE_CLASSES[area]}`}
                        >
                          {area}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-bold text-white">
                        {check}
                      </td>
                      <td className="px-4 py-3 text-[#9EB7B9]">
                        {whatGoodLooksLike}
                      </td>
                      <td className="px-4 py-3 text-[#E59A5A]">
                        <div className="flex items-start gap-1.5">
                          <CaveatInfoIcon />
                          <span>{whatItCantPromise}</span>
                        </div>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
