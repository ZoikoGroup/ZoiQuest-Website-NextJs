import { Reveal, SplitText } from "@/components/home";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const LINKS = [
  { title: "Crawlability", text: "Can a request reach the page at all?" },
  { title: "Fetch response", text: "What status and content came back?" },
  { title: "Indexability", text: "Do directives allow indexing?" },
  { title: "Indexed status", text: "Is it actually in the index?" },
  { title: "Rich-result eligibility", text: "Could it qualify for a feature?" },
  { title: "Ranking", text: "Where, if at all, does it appear?" },
];

/** Section 3 — The distinction that matters most (six things, one chain) */
export default function DiscoveryChain() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>The distinction that matters most</Eyebrow>
            <SplitText as="h2" text="Six things that are not interchangeable" className={H2_FIT} />
            <p className="max-w-[770px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Most technical-SEO confusion comes from treating these as one.
              They&apos;re a chain — and each link is a different question.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:grid-cols-6 xl:gap-[30px]">
          {LINKS.map((link, i) => (
            <li key={link.title} className="relative">
              <Reveal delay={i * 70} className="h-full">
                <div className="h-full rounded-[14px] border border-[#9ED3CF] border-t-4 bg-white px-4 pb-5 pt-5 transition-shadow hover:shadow-[0_14px_30px_-18px_rgba(7,40,44,0.35)]">
                  <p className="text-xs font-semibold text-[#00B3A4]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-[15px] font-semibold text-[#0C2E30]">{link.title}</p>
                  <p className="mt-1 text-[13px] leading-5 text-[#466B6F]">{link.text}</p>
                </div>
              </Reveal>
              {i < LINKS.length - 1 && (
                <ArrowRightIcon
                  aria-hidden="true"
                  className="absolute -right-[23px] top-1/2 hidden size-4 -translate-y-1/2 text-[#9ED3CF] xl:block"
                />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
