import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

const DESTINATIONS = [
  {
    title: "Competitor Benchmarking",
    text: "Compare relevant peers on equal terms.",
    image: `${IMG}related-competitor-benchmarking.webp`,
    href: "/competitor-benchmarking",
  },
  {
    title: "Backlinks",
    text: "See the sources that point to a site.",
    image: `${IMG}related-backlinks.webp`,
    href: "/backlink-intelligence",
  },
  {
    title: "Market Demand",
    text: "Read demand signals with their context.",
    image: `${IMG}related-market-demand.webp`,
    href: "/market-demand",
  },
];

/** Section 14 — Related destinations (Keep exploring Market & Authority) */
export default function RelatedDestinations() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-3.5">
            <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
              / Related destinations
            </p>
            <SplitText
              as="h2"
              text="Keep exploring Market & Authority"
              className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
            />
            <p className="max-w-[760px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
              Links appear only for published pages.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16">
          {DESTINATIONS.map((dest, i) => (
            <Reveal key={dest.title} delay={i * 80}>
              <Link
                href={dest.href}
                className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.28)]"
              >
                <div className="relative h-[220px] w-full shrink-0 overflow-hidden bg-[#0B3D44]">
                  <Image
                    src={dest.image}
                    alt={dest.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-[26px]">
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {dest.title}
                  </h3>
                  <p className="flex-1 text-[15px] leading-6 text-[#4A5F62]">
                    {dest.text}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-base font-semibold leading-[19.2px] text-[#10535A]">
                    <span>Open</span>
                    <Image
                      src={`${ICON}related-arrow.svg`}
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                      className="size-[18px] transition-transform duration-200 group-hover:translate-x-1"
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
