import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { ArrowRightIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { SearchIcon } from "@/components/technical-site-audits/icons";
import { FileTextIcon, LinkChainIcon } from "./icons";

const POINTS = [
  { Icon: TranslateIcon, lead: "Translation vs localization.", text: "Adapt wording, examples and intent—not just keywords." },
  { Icon: FileTextIcon, lead: "Localized information architecture.", text: "Pages organized for each audience, not copied across." },
  { Icon: LinkChainIcon, lead: "URL and technical patterns.", text: "Canonical, hreflang and x-default declared deliberately." },
  { Icon: SearchIcon, lead: "Sampling.", text: "Observations are samples with stated scope—there is no single rule for every market." },
];

const LOCALES = ["en-US", "fr-FR", "ja-JP"];

/** Section 4 — International SEO (translation is only the beginning) */
export default function InternationalSeo() {
  return (
    <section id="international-seo" className="w-full scroll-mt-24 bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[88px]">
          <Reveal>
            <div className="relative h-[340px] overflow-hidden rounded-[18px] shadow-[0_30px_60px_-30px_rgba(7,40,44,0.45)] sm:h-[560px]">
              <Image
                src="/images/international-local-seo-v2/international-seo-translation.webp"
                alt="Colleagues smiling while reviewing documents at a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 rounded-[14px] bg-white px-5 py-4 shadow-md">
                <p className="text-xs text-[#2F4F52]">Locale cluster · illustrative</p>
                <ul className="mt-2 flex gap-2">
                  {LOCALES.map((l) => (
                    <li key={l} className="rounded-full bg-[#E3F5F3] px-3 py-1 text-[13px] font-semibold text-[#0C2E30]">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-4">
              <Eyebrow>International SEO</Eyebrow>
              <SplitText as="h2" lines={["Translation is only the", "beginning"]} className={H2_FIT} />
              <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                Reaching a new market takes more than swapping words. Structure,
                URLs and technical signals each need their own evidence.
              </p>
              <ul className="mt-3 flex flex-col gap-4">
                {POINTS.map(({ Icon, lead, text }) => (
                  <li key={lead} className="flex items-start gap-3 text-[15px] leading-6 text-[#2F4F52]">
                    <Icon className="mt-0.5 size-5 shrink-0 text-[#00B3A4]" />
                    <span>
                      <strong className="font-semibold text-[#0C2E30]">{lead}</strong> {text}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="#site-structure"
                className="mt-2 inline-flex items-center gap-2 font-semibold text-[#10535A] transition-colors hover:text-[#00B3A4]"
              >
                See the technical checks
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
