import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  EyeOffIcon,
  FileCodeIcon,
  InfoIcon,
  LockIcon,
  MapIcon,
  RouteIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CardLines, Lines, SplitIntro } from "./ui";

const SIGNALS: {
  icon: IconComponent;
  title: string;
  body: string[];
  note: string[];
  image: string;
  alt: string;
}[] = [
  {
    icon: FileCodeIcon,
    title: "robots.txt",
    body: ["Asks bots not to crawl certain", "paths."],
    note: ["Isn't security. Blocked pages can", "still be indexed if linked."],
    image: "/images/fundamentals/crawling-robots-txt.webp",
    alt: "Robot hand beside a person holding a laptop",
  },
  {
    icon: EyeOffIcon,
    title: "noindex",
    body: ["Asks search engines not to store", "the page."],
    note: ["Only works if the bot can crawl the", "page to see it."],
    image: "/images/fundamentals/crawling-noindex.webp",
    alt: "Stack of clipped documents next to a laptop",
  },
  {
    icon: RouteIcon,
    title: "Canonical",
    body: ["Suggests the preferred URL among", "duplicates."],
    note: ["It's a hint. The engine may choose", "another."],
    image: "/images/fundamentals/crawling-canonical.webp",
    alt: "Laptop on a desk showing source code",
  },
  {
    icon: MapIcon,
    title: "Sitemap",
    body: ["Lists URLs you'd like discovered."],
    note: ["Helps discovery. Doesn't guarantee", "indexing."],
    image: "/images/fundamentals/crawling-sitemap.webp",
    alt: "Person at a laptop reviewing a site map diagram",
  },
];

/** Section 06 — CRAWLING & INDEXING (Four signals people often mix up) */
export default function CrawlingIndexing() {
  return (
    <section
      id="crawling-indexing"
      className="w-full scroll-mt-24 bg-[#07282C] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <SplitIntro
          tone="dark"
          eyebrow="06 · Crawling & indexing"
          lines={["Four signals people often mix", "up"]}
          lead={
            <Lines
              lines={[
                "Crawling and indexing are controlled differently. Using the wrong",
                "signal is one of the most common technical mistakes.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[64px] xl:grid-cols-4">
          {SIGNALS.map(({ icon: Icon, title, body, note, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.05]">
                  <div className="relative aspect-[293/183] w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 295px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="flex items-center gap-2.5 text-[19px] font-bold leading-[25.95px] text-white">
                      <Icon className="size-5 shrink-0 text-[#00C8B8]" />
                      {title}
                    </h3>
                    {/* Body grows so every note sits level, as in the design. */}
                    <p className="mt-3 flex-1 text-[15px] leading-[23px] text-[#B9CFD0]">
                      <CardLines lines={body} />
                    </p>
                    <p className="mt-3 flex items-start gap-2 text-[14px] leading-[21px] text-[#F3DDAA]">
                      <InfoIcon className="mt-[3px] size-[15px] shrink-0" />
                      <span>
                        <CardLines lines={note} />
                      </span>
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={120}>
          <p className="mt-10 flex items-center gap-3 text-[15px] text-[#B9CFD0] lg:mt-[56px]">
            <LockIcon className="size-[18px] shrink-0 text-[#00C8B8]" />
            To keep a page private, use a login or password, not robots.txt.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
