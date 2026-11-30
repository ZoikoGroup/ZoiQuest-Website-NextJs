import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { TranslateIcon } from "@/components/prompt-research/icons";
import { ArrowRightIcon, GlobeIcon } from "@/components/rank-tracking/icons";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";
import { InfoIcon, MapPinIcon } from "./icons";

const D = "/images/international-local-seo-v2/";

const CARDS = [
  {
    Icon: GlobeIcon,
    title: "The international challenge",
    text: "A site can be understood differently across languages, countries and search surfaces. Effective comparison starts by specifying each dimension before interpreting a result.",
    image: `${D}challenge-bilingual-street-sign.webp`,
    alt: "Street sign with Portuguese and Chinese lettering",
    href: "#six-dimensions",
  },
  {
    Icon: MapPinIcon,
    title: "A local result is context-sensitive",
    text: "A local search result can depend on search location, query, device and source. A single observation does not establish universal visibility.",
    image: `${D}challenge-corner-store.webp`,
    alt: "Corner store on a busy city street",
    href: "#local-seo",
  },
  {
    Icon: TranslateIcon,
    title: "Translate carefully; localize responsibly",
    text: "Useful localized content reflects audience context and intent—not simply translated keywords. Each published language URL requires verified content and technical checks.",
    image: `${D}challenge-colleagues-laptop.webp`,
    alt: "Two colleagues reviewing a laptop together",
    href: "#international-seo",
  },
];

/** Section 2 — The challenge (discovery isn't the same in every market) */
export default function Challenge() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col gap-4">
              <Eyebrow>The challenge</Eyebrow>
              <SplitText as="h2" lines={["Discovery isn't the same", "in every market"]} className={H2_FIT} />
            </div>
            <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              Country, language, city and search surface each change what
              &ldquo;visible&rdquo; means. The examples here are schematic—not a
              list of covered markets.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-12 flex items-start gap-3 rounded-[16px] border border-[#DCE8E8] bg-[#F4F8F8] px-6 py-5 text-[15px] leading-6 text-[#2F4F52] sm:items-center lg:mt-16">
            <InfoIcon className="mt-0.5 size-5 shrink-0 text-[#00B3A4] sm:mt-0" />
            <span>
              <strong className="font-semibold text-[#0C2E30]">Schematic, not live data.</strong> The
              examples on this page contain no numbers and make no claim about how many countries are covered.
            </span>
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map(({ Icon, title, text, image, alt, href }, i) => (
            <Reveal key={title} delay={i * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.3)]">
                <div className="relative h-[240px] overflow-hidden lg:h-[272px]">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 396px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-4 left-4 flex size-11 items-center justify-center rounded-xl bg-white text-[#0C2E30] shadow-sm">
                    <Icon className="size-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-6 pb-8 pt-6">
                  <h3 className="text-lg font-semibold text-[#0C2E30]">{title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-6 text-[#51696B]">{text}</p>
                  <Link
                    href={href}
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-[#10535A] transition-colors hover:text-[#00B3A4]"
                  >
                    Learn more
                    <ArrowRightIcon className="size-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
