import { Reveal } from "@/components/home";
import { MessageIcon } from "@/components/ai-visibility/icons";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { ShieldCheckIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { LockIcon, SearchIcon } from "@/components/technical-site-audits/icons";
import { FileTextIcon, IconTile, MapPinIcon } from "./icons";

const DIMENSIONS = [
  { Icon: TranslateIcon, title: "Public UI locale", text: "Language shown in the website.", note: "e.g. English (illustrative)" },
  { Icon: MapPinIcon, title: "Research territory", text: "Country or city of observation.", note: "No presumed worldwide coverage." },
  { Icon: SearchIcon, title: "Search surface", text: "Web, maps or AI answer.", note: "Only cleared, supported sources." },
  { Icon: MessageIcon, title: "Query language", text: "Language of the query and the answer.", note: "Not inferred from billing." },
  { Icon: LockIcon, title: "Tenant data region", text: "Workspace processing constraint.", note: "Authorized IAM and policy only." },
  { Icon: FileTextIcon, title: "Billing jurisdiction", text: "Contract and tax relationship.", note: "Set by the commercial workflow." },
];

/** Section 3 — Six dimensions, kept separate */
export default function SixDimensions() {
  return (
    <section id="six-dimensions" className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Six dimensions"
          title="Six dimensions, kept separate"
          intro="Market, language and commercial settings are independent. Choosing one never silently changes another."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {DIMENSIONS.map(({ Icon, title, text, note }, i) => (
            <Reveal key={title} delay={(i % 3) * 70}>
              <div className="h-full rounded-[18px] border border-[#DCE8E8] bg-white px-6 pb-8 pt-7">
                <div className="flex items-start justify-between">
                  <IconTile>
                    <Icon className="size-5" />
                  </IconTile>
                  <span className="text-xs font-semibold text-[#0A6B66]">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-[#51696B]">{text}</p>
                <p className="mt-3 text-[13px] text-[#466B6F]">{note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-6 flex items-start gap-3 rounded-[16px] bg-[#10535A] px-6 py-5 text-[15px] leading-6 text-white sm:items-center sm:px-8">
            <ShieldCheckIcon className="mt-0.5 size-5 shrink-0 text-[#00C8B8] sm:mt-0" />
            <span>
              <strong className="font-semibold">Rule:</strong> selecting one dimension must not silently change
              another. Dependencies require labeled, authorized decisions.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
