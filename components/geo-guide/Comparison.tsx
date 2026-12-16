import Image from "next/image";
import { Reveal } from "@/components/home";
import {
  SearchIcon,
  SparklesIcon,
  TextQuoteIcon,
  type IconComponent,
} from "./icons";
import { CONTAINER, CenteredIntro, Lines } from "./ui";

const LABELS: {
  icon: IconComponent;
  title: string;
  body: string;
  image: string;
  alt: string;
}[] = [
  {
    icon: SearchIcon,
    title: "SEO",
    body: "Helps people find web pages in search results.",
    image: "/images/geo-guide/compare-seo.webp",
    alt: "Close-up of a laptop keyboard beneath a glowing search bar",
  },
  {
    icon: TextQuoteIcon,
    title: "AEO",
    body: "Makes answers clear and easy to check.",
    image: "/images/geo-guide/compare-aeo.webp",
    alt: "Three colleagues talking in front of screens in a control room",
  },
  {
    icon: SparklesIcon,
    title: "GEO",
    body: "Looks at content in AI-generated answers.",
    image: "/images/geo-guide/compare-geo.webp",
    alt: "Relief map of a region with mountains and coastline",
  },
];

/** Section 03 — SEO VS AEO VS GEO (Different focus, lots of overlap) */
export default function Comparison() {
  return (
    <section
      id="seo-aeo-geo"
      className="w-full scroll-mt-24 bg-[#F4F8F8] py-20 lg:py-[114px]"
    >
      <div className={CONTAINER}>
        <CenteredIntro
          eyebrow="03 · SEO vs AEO vs GEO"
          title="Different focus, lots of overlap"
          lead={
            <Lines
              lines={[
                "These labels are teaching tools, not official categories. None of them replaces useful,",
                "accessible content.",
              ]}
            />
          }
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-[64px]">
          {LABELS.map(({ icon: Icon, title, body, image, alt }, i) => (
            <li key={title}>
              <Reveal delay={i * 60} className="h-full">
                <div className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E3ECEC] bg-white">
                  <div className="relative aspect-[398/249] w-full">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width: 1280px) 398px, (min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 px-6 pb-8 pt-6">
                    <h3 className="flex items-center gap-2.5 text-[19px] font-bold leading-[25.95px] text-[#0C2E30]">
                      <Icon className="size-5 shrink-0 text-[#0A6B66]" />
                      {title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-6 text-[#51696B]">
                      {body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
