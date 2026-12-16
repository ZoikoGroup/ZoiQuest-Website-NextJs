"use client";

import { Reveal } from "@/components/home";
import { ALPHABET, CATEGORIES, LETTERS_IN_USE } from "./data";
import { scrollToTerms, useGlossaryFilter } from "./GlossaryFilter";
import { CONTAINER, Lines, SplitIntro } from "./ui";

/** Section — BROWSE (Find a term by letter or by topic) */
export default function Browse() {
  const { letter, setLetter } = useGlossaryFilter();

  return (
    <section id="browse" className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SplitIntro
          eyebrow="Browse"
          lines={["Find a term by letter or by", "topic"]}
          lead={
            <Lines
              lines={[
                "Every term has its own link, so you can share or cite an exact",
                "definition.",
              ]}
            />
          }
        />

        <Reveal delay={80}>
          <nav aria-label="Glossary A to Z" className="mt-12 lg:mt-[64px]">
            <ul className="flex flex-wrap gap-2 sm:gap-[8px]">
              {ALPHABET.map((l) => {
                const enabled = LETTERS_IN_USE.has(l);
                const active = letter === l;
                return (
                  <li key={l}>
                    <button
                      type="button"
                      disabled={!enabled}
                      aria-pressed={active}
                      aria-label={
                        enabled ? `Show terms starting with ${l}` : `No terms start with ${l}`
                      }
                      onClick={() => {
                        setLetter(active ? null : l);
                        if (!active) scrollToTerms();
                      }}
                      className={`flex size-11 items-center justify-center rounded-[10px] text-[16px] font-bold transition-colors sm:size-[46px] ${
                        !enabled
                          ? "cursor-not-allowed bg-[#F1F5F5] text-[#C3CFCF]"
                          : active
                            ? "cursor-pointer border border-[#00C8B8] bg-[#00C8B8] text-[#07282C]"
                            : "cursor-pointer border border-[#BFDCD8] bg-white text-[#0C2E30] hover:border-[#00C8B8] hover:bg-[#E9F7F5]"
                      }`}
                    >
                      {l}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Reveal>

        <Reveal delay={140}>
          <nav aria-label="Glossary topics" className="mt-5">
            <ul className="flex flex-wrap gap-3">
              {CATEGORIES.map(({ id, title, icon: Icon, terms }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex h-[42px] items-center gap-2 rounded-full border border-[#DCE7E7] bg-white px-4 text-[15px] font-bold text-[#0C2E30] transition-colors hover:border-[#00C8B8] hover:bg-[#F4FBFA]"
                  >
                    <Icon className="size-4 shrink-0 text-[#0C2E30]" />
                    {title}
                    <span className="font-semibold text-[#6E8486]">{terms.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
