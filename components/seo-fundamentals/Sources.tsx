import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { BookMarkedIcon, RefreshIcon } from "./icons";
import { BODY, CONTAINER, CardLines, Eyebrow, H2, Lines } from "./ui";

const SOURCES = [
  {
    label: "Google Search Central: SEO Starter Guide",
    href: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  },
  {
    label: "Google Search Essentials",
    href: "https://developers.google.com/search/docs/essentials",
  },
  {
    label: "Google: How Search Works",
    href: "https://developers.google.com/search/docs/fundamentals/how-search-works",
  },
  {
    label: "Google: robots.txt and sitemap documentation",
    href: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
  },
  {
    label: "Google: Structured data policies",
    href: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
  },
  {
    label: "Google: Creating helpful, people-first content",
    href: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
  },
  {
    label: "W3C: Web Content Accessibility Guidelines 2.2",
    href: "https://www.w3.org/TR/WCAG22/",
  },
];

/** Section — SOURCES & FACT-CHECKING (Where this guide comes from) */
export default function Sources() {
  return (
    <section
      id="sources"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div
        className={`${CONTAINER} grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_548px] xl:gap-16`}
      >
        <div>
          <Reveal>
            <Eyebrow>Sources & fact-checking</Eyebrow>
            <SplitText
              as="h2"
              lines={["Where this guide comes", "from"]}
              className={`mt-[15px] ${H2}`}
            />
            <p className={`mt-4 ${BODY}`}>
              <Lines
                lines={[
                  "Built from official documentation and reviewed by an SEO specialist. Google's",
                  "guidance is specific to Google. We note where other engines may differ.",
                ]}
              />
            </p>
          </Reveal>

          <Reveal delay={80}>
            <ul className="mt-6">
              {SOURCES.map((s) => (
                <li
                  key={s.label}
                  className="border-b border-[#DCE8E9] last:border-b-0"
                >
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-2.5 text-[15px] leading-6 text-[#0C2E30] transition-colors hover:text-[#0A6B66]"
                  >
                    <BookMarkedIcon className="size-4 shrink-0 text-[#0A6B66]" />
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mx-auto w-full max-w-[548px]">
            <div className="relative aspect-[548/411] w-full overflow-hidden rounded-[20px]">
              <Image
                src="/images/fundamentals/sources-seo-specialist.webp"
                alt="SEO specialist at a desk with a monitor showing analytics dashboards"
                fill
                sizes="(min-width: 1280px) 548px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-start gap-4 rounded-[16px] border border-[#E3ECEC] bg-white px-5 py-5">
              <RefreshIcon className="mt-0.5 size-5 shrink-0 text-[#0A6B66]" />
              <div>
                <p className="text-[17px] font-bold leading-6 text-[#0C2E30]">
                  Kept current
                </p>
                <p className="text-[14px] leading-[21px] text-[#51696B]">
                  <CardLines
                    lines={[
                      "Re-checked when search engines update their documentation.",
                      "Corrections are dated.",
                    ]}
                  />
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
