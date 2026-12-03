import type { ComponentType, SVGProps } from "react";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { FileSearchIcon } from "@/components/commerce-paid-signals/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { NodesIcon } from "@/components/technical-site-audits/icons";

type Card = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  tag: string;
  text: string;
  points: string[];
  accent: string;
};

const CARDS: Card[] = [
  {
    Icon: FileSearchIcon,
    title: "Intelligence",
    tag: "ZoiQuest · A1",
    text: "Observe, explain, prioritize and decide — reversibly.",
    points: ["Work that can be undone or re-run", "No action on the outside world", "Evidence, with its limits, in view"],
    accent: "#00C8B8",
  },
  {
    Icon: NodesIcon,
    title: "Execution",
    tag: "ZoikoVertex · A2",
    text: "Carry out approved marketing actions — under a grant.",
    points: ["Real-world actions, separately authorized", "Its own entitlement and workspace", "Human approval before anything runs"],
    accent: "#8A6A30",
  },
];

/** Section 3 — Two kinds of work (reversible intelligence, granted execution) */
export default function TwoKinds() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Two kinds of work"
          title="Reversible intelligence, granted execution"
          intro="The difference is deliberate: understanding can be undone; acting on the world is gated."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {CARDS.map(({ Icon, title, tag, text, points, accent }, i) => (
            <Reveal key={title} delay={i * 100} className="h-full">
              <article
                className="h-full rounded-[18px] border border-t-4 bg-white px-6 pb-10 pt-7 sm:px-[30px]"
                style={{ borderColor: accent }}
              >
                <div className="flex items-start gap-4">
                  <Icon className="mt-1 size-6 shrink-0 text-[#0C2E30]" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-[20px] font-semibold leading-8 text-[#0C2E30]">{title}</h3>
                      <span className="text-sm font-semibold text-[#0A6B66]">{tag}</span>
                    </div>
                    <p className="text-[15px] leading-6 text-[#2F4F52]">{text}</p>
                    <ul className="mt-6 flex flex-col gap-3">
                      {points.map((p) => (
                        <li key={p} className="flex items-center gap-3 text-sm leading-[22px] text-[#2F4F52]">
                          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-[2px] bg-[#00B3A4]" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
