import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/market-demand/";
const ICON = "/images/market-demand/icons/";

const LEDGERS = [
  {
    icon: `${ICON}ledger-territory.svg`,
    title: "Territory ledger",
    rows: [
      "Country or subregion",
      "Geographic granularity",
      "Licensed coverage",
    ],
  },
  {
    icon: `${ICON}ledger-language.svg`,
    title: "Language ledger",
    rows: ["Query language", "Display language", "Translated intent"],
  },
];

/** Section 5 — Territory and language (Where, and in which language, are separate questions) */
export default function TerritoryAndLanguage() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / Territory and language
              </p>
              <SplitText
                as="h2"
                text="Where, and in which language, are separate questions"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Country or subregion, query language and interface locale are
                kept apart. No language is inferred from a location.
              </p>
              <div className="relative mt-4 h-[220px] overflow-hidden rounded-[28px] bg-[#0B3D44] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[260px]">
                <Image
                  src={`${IMG}territory-multilingual-signs.webp`}
                  alt="Signs in several languages"
                  fill
                  sizes="(max-width: 1024px) 100vw, 588px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-4">
              {LEDGERS.map((ledger) => (
                <article
                  key={ledger.title}
                  className="flex flex-col gap-1.5 rounded-[24px] border border-[#DCE8E8] bg-white p-[26px]"
                >
                  <div className="flex items-center gap-3.5 pb-2">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                      <Image
                        src={ledger.icon}
                        alt=""
                        width={22}
                        height={22}
                        unoptimized
                        className="size-[22px]"
                      />
                    </div>
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {ledger.title}
                    </h3>
                  </div>

                  {ledger.rows.map((label) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-3.5 border-b border-dashed border-[#DCE8E8] py-[11px]"
                    >
                      <span className="w-[170px] shrink-0 text-[15px] font-semibold text-[#07282C]">
                        {label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-[9px] flex-1 rounded-[5px] bg-[#CFE0E0]"
                      />
                    </div>
                  ))}

                  <p className="pt-1.5 text-xs text-[#4A5F62]">
                    Specimen ledger. Not a live filter.
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
