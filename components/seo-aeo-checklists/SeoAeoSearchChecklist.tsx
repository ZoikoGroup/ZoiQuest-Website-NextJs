import Image from "next/image";
import { CONTAINER } from "@/components/rank-tracking/ui";

type ChecklistArea = "Technical" | "Appearance" | "Content" | "Measurement";

interface SeoCheckRow {
  id: string;
  area: ChecklistArea;
  check: string;
  whatGoodLooksLike: string;
  whatItCantPromise: string;
}

function CaveatInfoIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-0.5 size-3.5 shrink-0 text-[#C26A2D]"
    >
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 7.25v3.25M8 5.25h.01"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

const SEO_CHECKLIST_ROWS: readonly SeoCheckRow[] = [
  {
    id: "SEO01",
    area: "Technical",
    check: "Crawl access",
    whatGoodLooksLike: "The page is public and meant to be crawled.",
    whatItCantPromise: "robots.txt isn\u2019t a security barrier.",
  },
  {
    id: "SEO02",
    area: "Technical",
    check: "Index eligibility",
    whatGoodLooksLike:
      "No accidental noindex; the canonical points where you intend.",
    whatItCantPromise: "Crawlable doesn\u2019t mean indexed.",
  },
  {
    id: "SEO03",
    area: "Technical",
    check: "Status code",
    whatGoodLooksLike: "Public pages return a stable, correct HTTP status.",
    whatItCantPromise: "Maintenance pages need a noted exception.",
  },
  {
    id: "SEO04",
    area: "Technical",
    check: "Sitemap hygiene",
    whatGoodLooksLike: "The sitemap lists your preferred, relevant URLs.",
    whatItCantPromise: "Helps discovery; doesn\u2019t guarantee indexing.",
  },
  {
    id: "SEO05",
    area: "Technical",
    check: "Internal links",
    whatGoodLooksLike: "Important pages are reachable by normal links.",
    whatItCantPromise: "Don\u2019t rely on hidden menus.",
  },
  {
    id: "SEO06",
    area: "Technical",
    check: "Mobile & reflow",
    whatGoodLooksLike: "Content works at every screen size.",
    whatItCantPromise: "No sideways scrolling of the page body.",
  },
  {
    id: "SEO07",
    area: "Technical",
    check: "Performance baseline",
    whatGoodLooksLike: "Measure real speed with a repeatable setup.",
    whatItCantPromise: "Never invent Core Web Vitals numbers.",
  },
  {
    id: "SEO08",
    area: "Appearance",
    check: "Title & description",
    whatGoodLooksLike: "Each page has a clear, unique title and summary.",
    whatItCantPromise: "Search engines may rewrite snippets.",
  },
  {
    id: "SEO09",
    area: "Appearance",
    check: "Structured data",
    whatGoodLooksLike: "Markup matches what\u2019s visible on the page.",
    whatItCantPromise: "Valid markup doesn\u2019t ensure rich results.",
  },
  {
    id: "SEO10",
    area: "Content",
    check: "Search intent",
    whatGoodLooksLike: "The page answers a real task with original facts.",
    whatItCantPromise: "Don\u2019t force keywords or filler FAQs.",
  },
  {
    id: "SEO11",
    area: "Content",
    check: "Sources & authorship",
    whatGoodLooksLike:
      "Claims are sourced; dates change only when content does.",
    whatItCantPromise: "Never auto-update a date to look fresh.",
  },
  {
    id: "SEO12",
    area: "Measurement",
    check: "Metric definitions",
    whatGoodLooksLike:
      "Impressions, rankings, clicks and conversions kept apart.",
    whatItCantPromise: "Unavailable metrics stay \u201cunknown\u201d.",
  },
] as const;

const AREA_BADGE_CLASSES: Record<ChecklistArea, string> = {
  Technical: "border-[#DCE8EA] bg-[#F1F6F6] text-[#4A6366]",
  Appearance: "border-[#D8ECEA] bg-[#EBF6F5] text-[#1A6D66]",
  Content: "border-[#DCE8EA] bg-[#F1F6F6] text-[#4A6366]",
  Measurement: "border-[#DCE8EA] bg-[#F1F6F6] text-[#4A6366]",
};

/** Section 06 — CHECKLIST 1 · SEARCH (SEO) (Twelve checks for search visibility) */
export default function SeoAeoSearchChecklist() {
  return (
    <section
      id="checklists"
      className="w-full bg-[#F5F9F9] py-14 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,550fr)_minmax(0,520fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <p className="text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-[#0E7A72]">
              / Checklist 1 · Search (SEO)
            </p>

            <h2 className="mt-2 text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#07282C] sm:text-[40px] lg:text-[44px]">
              Twelve checks for search
              <br />
              visibility
            </h2>

            <p className="mt-3.5 max-w-[495px] text-[14px] leading-[22px] text-[#51696B] sm:text-[15px] sm:leading-[24px]">
              Technical access, how you appear in results, content quality and
              measurement. Each line ends with the one thing it can&apos;t
              promise.
            </p>
          </div>

          <div className="relative aspect-[520/310] w-full overflow-hidden rounded-[22px] bg-[#062428] shadow-[0_12px_32px_rgba(7,40,44,0.08)]">
            <Image
              src="/images/seo/4.png"
              alt="Specialist inspecting search visibility checklist criteria next to a laptop search bar"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="mt-9 overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white shadow-[0_6px_24px_rgba(7,40,44,0.04)] lg:mt-10">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E8EFEF] bg-[#FAFDFD] text-[10px] font-bold uppercase leading-[14px] tracking-[0.08em] text-[#7A9193]">
                  <th className="w-[8%] px-4 py-3.5">ID</th>
                  <th className="w-[12%] px-3 py-3.5">Area</th>
                  <th className="w-[18%] px-3 py-3.5">Check</th>
                  <th className="w-[31%] px-4 py-3.5">What good looks like</th>
                  <th className="w-[31%] px-4 py-3.5">
                    What it can&apos;t promise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF3F3] text-[11.5px] leading-[17px]">
                {SEO_CHECKLIST_ROWS.map(
                  ({
                    id,
                    area,
                    check,
                    whatGoodLooksLike,
                    whatItCantPromise,
                  }) => (
                    <tr
                      key={id}
                      className="transition-colors hover:bg-[#FAFDFD]"
                    >
                      <td className="px-4 py-3 font-mono text-[11px] font-bold text-[#0E7A72]">
                        {id}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex items-center rounded-[6px] border px-2 py-0.5 text-[10px] font-semibold leading-[14px] ${AREA_BADGE_CLASSES[area]}`}
                        >
                          {area}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-bold text-[#07282C]">
                        {check}
                      </td>
                      <td className="px-4 py-3 text-[#51696B]">
                        {whatGoodLooksLike}
                      </td>
                      <td className="px-4 py-3 text-[#C26A2D]">
                        <div className="flex items-start gap-1.5">
                          <CaveatInfoIcon />
                          <span>{whatItCantPromise}</span>
                        </div>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
