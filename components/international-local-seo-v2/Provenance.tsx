import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { DatabaseIcon, LayersIcon } from "@/components/technical-site-audits/icons";
import { AlertTriangleIcon, IconTile, KeyIcon, MapPinIcon } from "./icons";

const FIELDS = [
  { Icon: DatabaseIcon, title: "Source family", text: "Where it came from" },
  { Icon: MapPinIcon, title: "Geography", text: "Declared territory" },
  { Icon: TranslateIcon, title: "Language", text: "Query and content" },
  { Icon: LayersIcon, title: "Surface", text: "Web, local, paid, AI" },
  { Icon: KeyIcon, title: "Rights", text: "What use is permitted" },
  { Icon: AlertTriangleIcon, title: "Limits", text: "Known gaps" },
];

/** Section 8 — Evidence provenance (provenance on every observation) */
export default function Provenance() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Evidence provenance"
          title="Provenance on every observation"
          intro="Seven fields travel with each result, so you can judge how far to trust it."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-16 lg:grid-cols-6">
          {FIELDS.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 60}>
              <div className="h-full min-h-[180px] rounded-[18px] border border-[#DCE8E8] bg-white px-4 py-5">
                <IconTile className="size-[42px]">
                  <Icon className="size-5" />
                </IconTile>
                <p className="mt-4 text-lg font-semibold text-[#0C2E30]">{title}</p>
                <p className="mt-2 text-sm text-[#51696B]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-6 flex items-start gap-3 rounded-[16px] bg-[#10535A] px-6 py-5 text-[15px] leading-6 text-white sm:items-center sm:px-8">
            <ShieldCheckIcon className="mt-0.5 size-5 shrink-0 text-[#00C8B8] sm:mt-0" />
            <span>
              <strong className="font-semibold">No evidence, no comparison.</strong> When evidence is absent, no
              comparative value is displayed.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
