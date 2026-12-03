import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER } from "@/components/rank-tracking/ui";

const PAIRS = [
  { a: "Observed", b: "Modeled", text: "What was measured is not the same as what was estimated or inferred." },
  { a: "Paid", b: "Organic", text: "Impressions, clicks and spend are different from ranking and visibility." },
  { a: "Attribution", b: "Incrementality", text: "Crediting a touch isn't proof it caused the outcome." },
  { a: "Free listing", b: "Sponsored", text: "An unpaid commerce surface is not a paid Shopping placement." },
  { a: "Marketing", b: "Tenant data", text: "A public page is not authenticated account intelligence." },
  { a: "Overlap", b: "Sum", text: "Shared topics don't license adding metrics together." },
];

/** Section 6 — Stay honest (the separations that keep it true) */
export default function Separations() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Stay honest"
          title="The separations that keep it true"
          intro="Blur any of these and a channel story becomes a fiction. ZoiQuest keeps them apart by design."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {PAIRS.map(({ a, b, text }, i) => (
            <Reveal key={a} delay={(i % 3) * 70}>
              <div className="h-full rounded-[14px] border border-[#DCE8E8] bg-white px-[22px] pb-7 pt-6 transition-colors hover:border-[#9ED3CF]">
                <p className="text-[15px] font-semibold text-[#0C2E30]">
                  {a}
                  <span aria-label="is not" className="mx-2.5 text-[#466B6F]">≠</span>
                  {b}
                </p>
                <p className="mt-2.5 text-sm leading-[22px] text-[#466B6F]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
