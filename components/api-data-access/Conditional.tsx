import Link from "next/link";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { GaugeIcon, LayersIcon, NodesIcon, RouteIcon } from "@/components/technical-site-audits/icons";

const CAPABILITIES = [
  { Icon: RouteIcon, title: "REST endpoints", text: "Governed read access to evidence." },
  { Icon: NodesIcon, title: "Webhooks", text: "Event notifications, scope-checked." },
  { Icon: LayersIcon, title: "SDKs", text: "Typed clients over the same gates." },
  { Icon: GaugeIcon, title: "Rate & quotas", text: "Limits confirmed per agreement." },
];

/** Section 10 — Conditional capabilities (described as proposed — confirmed with evidence) */
export default function Conditional() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Conditional capabilities"
          title="Described as proposed — confirmed with evidence"
          intro="These are intended parts of the model. We won't assert them as live without release evidence."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {CAPABILITIES.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 70}>
              <div className="h-full rounded-[18px] border border-[#DCE8E8] bg-white px-6 pb-6 pt-7">
                <div className="flex items-start justify-between gap-2">
                  <Icon className="size-5 text-[#0C2E30]" />
                  <span className="rounded-full bg-[#FDF0E3] px-2.5 py-1 text-[11px] font-semibold text-[#9A5A1C]">
                    Proposed
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-1 text-[15px] leading-6 text-[#2F4F52]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <Link
            href="/#book-demo"
            className="mt-8 inline-flex items-center gap-2 text-lg font-semibold text-[#0A6B66] transition-colors hover:text-[#00B3A4]"
          >
            Request API &amp; data-access documentation
            <ArrowRightIcon className="size-[18px]" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
