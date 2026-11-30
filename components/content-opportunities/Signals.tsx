import { Reveal } from "@/components/home";
import { SparklesIcon } from "@/components/ai-visibility/icons";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER } from "@/components/rank-tracking/ui";
import { FileEditIcon, SearchIcon } from "@/components/technical-site-audits/icons";

const SIGNALS = [
  { Icon: SearchIcon, title: "Search intent", text: "What people are looking for, by topic and query." },
  { Icon: SparklesIcon, title: "AI-answer context", text: "How answers reference topics — distinct from SERP demand or a generation promise." },
  { Icon: FileEditIcon, title: "Existing content", text: "What you already publish — coverage, overlap and gaps." },
];

/** Section 6 — What it connects (three signals, kept distinct) */
export default function Signals() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="What it connects"
          title="Three signals, kept distinct"
          intro="Brought together for context — never blended into one number, and never confused with each other."
        />
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 lg:mt-16 lg:max-w-[1180px] lg:gap-10">
          {SIGNALS.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="flex flex-col">
                <Icon className="size-6 text-[#165258]" />
                <h3 className="mt-5 text-lg font-semibold text-[#0C2E30]">{title}</h3>
                <p className="mt-1 text-[15px] leading-6 text-[#2F4F52]">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
