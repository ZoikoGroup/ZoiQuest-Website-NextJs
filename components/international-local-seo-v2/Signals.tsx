import { Reveal, SplitText } from "@/components/home";
import { MessageIcon } from "@/components/ai-visibility/icons";
import { H2_FIT_DARK } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { SearchIcon } from "@/components/technical-site-audits/icons";
import { LinkChainIcon, MapPinIcon, MegaphoneIcon } from "./icons";

const SURFACES = [
  { Icon: SearchIcon, title: "Web results", text: "Ranked pages for a query, shown with declared territory, language and device." },
  { Icon: MapPinIcon, title: "Map & local results", text: "What appeared for a place and a query. An observation, not proof of ownership." },
  { Icon: MegaphoneIcon, title: "Paid results", text: "Sponsored placements, labeled and kept apart from organic observations." },
  { Icon: MessageIcon, title: "AI answers", text: "Generated answers and the sources they cite, with date and surface disclosed." },
  { Icon: LinkChainIcon, title: "Index & technical context", text: "Indexability, canonical and language signals behind what can appear." },
];

/** Section 7 — Signals (five search surfaces, never blended) */
export default function Signals() {
  return (
    <section className="w-full bg-[#07282C] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow tone="dark">Signals</Eyebrow>
            <SplitText as="h2" text="Five search surfaces, never blended" className={H2_FIT_DARK} />
            <p className="max-w-[790px] text-lg leading-7 text-[#B8D6D3] sm:text-[20px] sm:leading-[32px]">
              Organic web, local and map, paid, AI answers and index context are
              shown apart. Where coverage is unknown, a surface is labeled
              unsupported—never scored.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
          {SURFACES.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 90} className="h-full">
                <div className="h-full min-h-[260px] rounded-[20px] border border-white/10 bg-white/[0.05] p-6 transition-colors hover:border-[#00C8B8]/40">
                  <div className="flex items-start justify-between">
                    <span className="flex size-11 items-center justify-center rounded-[10px] bg-[#0E4A4F] text-[#00C8B8]">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs font-semibold text-white/50">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-5 text-lg font-semibold leading-6 text-white">{title}</p>
                  <p className="mt-3 text-[15px] leading-6 text-[#B8D6D3]">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
