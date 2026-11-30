import { Reveal } from "@/components/home";
import { SparklesIcon } from "@/components/ai-visibility/icons";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { BadgeCheckIcon, SearchIcon } from "@/components/technical-site-audits/icons";
import { ShoppingBagIcon } from "./icons";

const SURFACES = [
  { Icon: SearchIcon, title: "Unpaid search", text: "Observed organic appearance for commercial-intent content.", not: "necessarily a listing or an ad.", color: "#165258" },
  { Icon: ShoppingBagIcon, title: "Free product listing", text: "A product shown in a non-paid commerce surface where eligible.", not: "present in every market.", color: "#00C8B8" },
  { Icon: BadgeCheckIcon, title: "Paid placement", text: "Sponsored or account-scoped advertising surfaces, where authorized.", not: "CPC, budget or reach from public views.", color: "#8C6A2E" },
  { Icon: SparklesIcon, title: "AI product answer", text: "A qualified observed generative mention or context.", not: "a feed impression or a transaction.", color: "#10735F" },
];

/** Section 2 — Four surfaces, never merged */
export default function Surfaces() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Four surfaces, never merged"
          title="Where products are discovered — kept separate"
          intro="These are distinct surfaces with distinct evidence. ZoiQuest never blends them into one rank, funnel, score or causal contribution."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {SURFACES.map(({ Icon, title, text, not, color }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article
                className="flex h-full flex-col rounded-[18px] border border-t-4 bg-white px-6 pb-5 pt-7 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(7,40,44,0.35)]"
                style={{ borderColor: color }}
              >
                <Icon className="size-5 text-[#165258]" />
                <h3 className="mt-4 text-lg font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-1 flex-1 text-[15px] leading-6 text-[#2F4F52]">{text}</p>
                <p className="mt-5 border-t border-[#DCE8E8] pt-3 text-[13px] leading-5 text-[#2F4F52]">
                  <span className="font-semibold text-[#0C2E30]">Not:</span> {not}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
