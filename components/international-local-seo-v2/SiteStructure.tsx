import Link from "next/link";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/rank-tracking/icons";
import { CONTAINER } from "@/components/rank-tracking/ui";

const COLUMNS = ["URL / release status", "Canonical", "hreflang cluster", "Indexing / visitor action"];

const ROWS = [
  ["Approved en-US page", "Self, if unique", "Self + reciprocals", "Index when published"],
  ["Approved fr-FR page", "Self, if unique", "Self + reciprocals", "Translated copy and real URL"],
  ["Market unavailable", "No invented URL", "Do not list", "Coverage notice, not a false 404"],
  ["Draft translation", "No index", "Exclude cluster", "Editorial preview only"],
  ["x-default fallback", "Approved fallback", "Include where valid", "Not a forced IP redirect"],
];

const SIGNALS = [
  { title: "Canonical", text: "Each approved page points to itself when its content is unique." },
  { title: "hreflang", text: "Eligible alternates are live, correctly coded and mutually referenced." },
  { title: "x-default", text: "An approved fallback—never a forced redirect based on IP." },
];

/** Section 9 — Site structure (localized URLs, checked before they're trusted) */
export default function SiteStructure() {
  return (
    <section id="site-structure" className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          titleClassName={H2_FIT}
          eyebrow="Site structure"
          title="Localized URLs, checked before they're trusted"
          intro="Each published language URL needs verified content and consistent technical signals. Patterns below are illustrative; the real route and locale registry needs signed approval."
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[780px_1fr] lg:gap-14">
          <Reveal>
            <div className="overflow-hidden rounded-[20px] border border-[#DCE8E8] bg-[#F9FBFB] shadow-[0_30px_60px_-30px_rgba(7,40,44,0.35)]">
              <div className="flex items-center gap-4 bg-[#07282C] px-5 py-3.5">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-white" />
                  <span className="size-2.5 rounded-full bg-white" />
                  <span className="size-2.5 rounded-full bg-white" />
                </span>
                <span className="rounded-full border border-white/30 px-3 py-1 text-xs text-white/85">
                  example.com / locale-qa
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-lg font-bold text-[#0C2E30]">Locale URL QA matrix</p>
                  <span className="rounded-full bg-[#E3F5F3] px-3 py-1 text-[11px] font-semibold text-[#0A6B66]">
                    Illustrative patterns
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[640px] border-separate border-spacing-y-1.5 text-left text-[13px]">
                    <thead>
                      <tr className="text-white">
                        {COLUMNS.map((c, i) => (
                          <th
                            key={c}
                            scope="col"
                            className={`bg-[#10535A] px-3.5 py-3 font-semibold ${i === 0 ? "rounded-l-[10px]" : ""} ${
                              i === COLUMNS.length - 1 ? "rounded-r-[10px]" : ""
                            }`}
                          >
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {ROWS.map((row, r) => (
                        <tr key={row[0]} className={r % 2 === 1 ? "bg-[#EEF4F4]" : "bg-white"}>
                          {row.map((cell, i) => (
                            <td
                              key={cell}
                              className={`px-3.5 py-3 text-[#2F4F52] ${i === 0 ? "rounded-l-[10px] font-semibold text-[#0C2E30]" : ""} ${
                                i === row.length - 1 ? "rounded-r-[10px]" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-3 flex items-start gap-3 rounded-[12px] bg-[#E3F5F3] px-4 py-3.5 text-[13px] font-semibold leading-5 text-[#0C2E30]">
                  <CheckCircleIcon className="mt-0.5 size-[18px] shrink-0 text-[#10535A]" />
                  Check: reciprocal alternate links, valid language-region codes, indexable pages and consistent HTML
                  and sitemap declarations.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <ol className="flex flex-col gap-7">
              {SIGNALS.map((s, i) => (
                <li key={s.title} className="flex items-start gap-4">
                  <span className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-[#E3F5F3] text-xs font-semibold text-[#0C2E30]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-[#0C2E30]">{s.title}</p>
                    <p className="mt-2 text-[15px] leading-6 text-[#51696B]">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href="#evidence"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#10535A] transition-colors hover:text-[#00B3A4]"
            >
              See how we check
              <ArrowRightIcon className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
