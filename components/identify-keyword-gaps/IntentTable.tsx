import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const INTENTS = [
  {
    icon: "/images/identify-keyword-gaps/icons/intent-informational.svg",
    name: "Informational",
    searcher: "To understand or learn something.",
    page: "Explains clearly and completely.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/intent-commercial.svg",
    name: "Commercial",
    searcher: "To compare options before choosing.",
    page: "Helps weigh options honestly.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/intent-navigational.svg",
    name: "Navigational",
    searcher: "To reach a known site or page.",
    page: "Is the right destination.",
  },
  {
    icon: "/images/identify-keyword-gaps/icons/intent-transactional.svg",
    name: "Transactional",
    searcher: "To act or buy.",
    page: "Makes the next step simple.",
  },
];

/** Section 06 — INTENT TABLE (Relevance before volume) */
export default function IntentTable() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[15px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Intent first
              </p>
              <SplitText
                as="h2"
                text="Relevance before volume"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[588px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                The same words can mean different things. Intent is checked
                <br className="hidden min-[1400px]:inline" /> in context, and no
                universal intent classifier is claimed.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white lg:mt-16">
            <div className="hidden grid-cols-[240px_1fr_1fr] gap-6 bg-[#07282C] px-8 py-4 text-[14px] font-bold leading-[17.85px] text-white md:grid">
              <span>Intent</span>
              <span>What the searcher wants</span>
              <span>What a fitting page does</span>
            </div>

            <div className="divide-y divide-[#DCE8E8]">
              {INTENTS.map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-1 items-center gap-4 px-6 py-6 md:grid-cols-[240px_1fr_1fr] md:gap-6 md:px-8"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                      <Image
                        src={row.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </span>
                    <span className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {row.name}
                    </span>
                  </div>

                  <div>
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.06em] text-[#4A5F62] md:hidden">
                      What the searcher wants
                    </span>
                    <p className="text-[15px] leading-6 text-[#07282C]">
                      {row.searcher}
                    </p>
                  </div>

                  <div>
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.06em] text-[#4A5F62] md:hidden">
                      What a fitting page does
                    </span>
                    <p className="text-[15px] leading-6 text-[#07282C]">
                      {row.page}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-6 text-[13px] leading-[19.5px] text-[#4A5F62]">
            Country, language and result surface are separate context. Locale is
            never folded into the phrase itself.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
