import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { Reveal } from "@/components/home";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const IMG = "/images/market-demand/";
const ICONS = "/images/market-demand/icons/";

const DESTINATIONS = [
  {
    title: "Data & Trust",
    text: "Methodology, rights and privacy information.",
    image: `${IMG}related-data-trust.webp`,
    href: "/#data-trust",
  },
  {
    title: "Market & Authority",
    text: "The group this capability belongs to. Shown where published.",
    image: `${IMG}related-market-authority.webp`,
    href: "/share-of-voice",
  },
] as const;

export default function RelatedDestinations() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Related destinations"
          title="Keep exploring Market & Authority"
          intro="Links appear only for published pages."
          titleClassName={H2}
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {DESTINATIONS.map((item, i) => (
            <Reveal key={item.title} delay={0.07 * i}>
              <Link
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#DCE8E8] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#00C8B8]/50 hover:shadow-[0_18px_40px_-14px_rgba(7,40,44,0.12)]"
              >
                <div className="relative h-[220px] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="text-[20px] font-bold leading-[1.3] text-[#07282C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#4A5F62]">
                      {item.text}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-[#0A766F]">
                    <span>Open</span>
                    <Image
                      src={`${ICONS}related-arrow.svg`}
                      alt=""
                      width={16}
                      height={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      unoptimized
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
