import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { LockIcon } from "@/components/technical-site-audits/icons";
import { AlertCircleIcon, FileTextIcon, IconTile, LinkChainIcon, ListChecksIcon, UsersIcon } from "./icons";

const ITEMS = [
  { Icon: FileTextIcon, text: "Context travels with each priority" },
  { Icon: AlertCircleIcon, text: "Uncertainty stays visible" },
  { Icon: UsersIcon, text: "A named human review owner" },
  { Icon: ListChecksIcon, text: "Human-approved next steps" },
  { Icon: LockIcon, text: "No autonomous CMS publishing" },
  { Icon: LinkChainIcon, text: "Optional governed ZoikoVertex handoff" },
];

/** Section 13 — From evidence to action (priorities with context and an owner) */
export default function Priorities() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="From evidence to action"
          title="Priorities with context and an owner"
          intro="Priorities should carry context, uncertainty and review ownership. External actions remain separately approved."
        />

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {ITEMS.map(({ Icon, text }, i) => (
            <li key={text}>
              <Reveal delay={(i % 3) * 70} className="h-full">
                <div className="flex h-full items-center gap-4 rounded-[16px] border border-[#DCE8E8] bg-white px-5 py-5">
                  <IconTile>
                    <Icon className="size-5" />
                  </IconTile>
                  <p className="text-base font-semibold leading-[22px] text-[#0C2E30]">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[13px] leading-5 text-[#466B6F]">
          ZoiQuest is independently subscribable. ZoikoVertex is a separate Zoiko product; linking it uses explicit
          consent and separate entitlements—never bundled access.
        </p>
      </div>
    </section>
  );
}
