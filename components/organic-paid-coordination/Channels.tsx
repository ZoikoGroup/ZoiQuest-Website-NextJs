import { Reveal } from "@/components/home";
import { SparklesIcon } from "@/components/ai-visibility/icons";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { ShoppingBagIcon } from "@/components/commerce-paid-signals/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CheckCircleIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { SearchIcon } from "@/components/technical-site-audits/icons";

const CHANNELS = [
  { Icon: SearchIcon, title: "Organic search", text: "Unpaid visibility in classic results.", unit: "ranking & presence.", color: "#165258" },
  { Icon: SparklesIcon, title: "AI answers", text: "Sampled presence in generated answers.", unit: "mention / citation.", color: "#00C8B8" },
  { Icon: ShoppingBagIcon, title: "Free listings", text: "Non-paid commerce surfaces, where eligible.", unit: "listing presence.", color: "#10735F" },
  { Icon: CheckCircleIcon, title: "Paid placements", text: "Sponsored, account-scoped advertising.", unit: "impressions (permissioned).", color: "#8C6A2E" },
];

/** Section 3 — Four channels, never added (different surfaces, different units) */
export default function Channels() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Four channels, never added"
          title="Different surfaces, different units"
          intro="Each channel is its own evidence type. We keep them side by side — not stacked into a single, misleading total."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {CHANNELS.map(({ Icon, title, text, unit, color }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article
                className="flex h-full flex-col rounded-[18px] border border-t-4 bg-white px-6 pb-5 pt-7 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(7,40,44,0.35)]"
                style={{ borderColor: color }}
              >
                <Icon className="size-5 text-[#165258]" />
                <h3 className="mt-4 text-lg font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-1 flex-1 text-[15px] leading-6 text-[#2F4F52]">{text}</p>
                <p className="mt-5 border-t border-[#DCE8E8] pt-3 text-[13px] leading-5 text-[#2F4F52]">
                  <span className="font-semibold text-[#0A6B66]">Unit:</span> {unit}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
