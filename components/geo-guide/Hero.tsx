import Image from "next/image";
import Link from "next/link";
import TopicMenu from "@/components/seo-fundamentals/TopicMenu";
import { ArrowRightIcon } from "./icons";
import { CONTAINER, Lines, TOPICS } from "./ui";

/** Section 00 — HERO (GEO guide. Generative discovery, explained.) */
export default function Hero() {
  return (
    <section
      // Not overflow-hidden: the "Jump to a topic" menu must be able to
      // extend past the hero on small screens.
      className="relative w-full rounded-b-[40px] bg-[#0B4A52] lg:rounded-b-[80px]"
    >
      {/* Faded photo backdrop, clipped to the hero's rounded corners. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-[40px] lg:rounded-b-[80px]"
      >
        <Image
          src="/images/geo-guide/hero-backdrop-laptop-map.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.18]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(8, 64, 70, 0.55) 0%, rgba(8, 64, 70, 0.15) 60%, rgba(8, 64, 70, 0) 100%)",
          }}
        />
      </div>

      <div
        className={`${CONTAINER} relative py-16 sm:py-20 lg:pb-[110px] lg:pt-[110px]`}
      >
        <div className="grid grid-cols-1 items-center gap-12 xl:grid-cols-[1fr_500px] xl:gap-12 min-[1400px]:grid-cols-[1fr_560px] min-[1400px]:gap-16">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[17.85px] tracking-[0.2em] text-[#5BE3D6]">
                Learn the fundamentals
              </p>
            </div>

            {/* Always exactly four lines: each line is nowrap, and the size
                is capped so the longest line (~5.6em) fits the column. */}
            <h1
              className="animate-zq-fade-up mt-6 whitespace-nowrap text-[min(13vw,48px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl xl:text-[64px] min-[1400px]:text-[72px] min-[1400px]:leading-[74.88px]"
              style={{ animationDelay: "90ms" }}
            >
              <span className="block">GEO guide.</span>
              <span className="block text-[#00C8B8]">Generative</span>
              <span className="block text-[#00C8B8]">discovery,</span>
              <span className="block text-[#00C8B8]">explained.</span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[620px] text-base leading-7 text-white/85 sm:text-[17.5px] sm:leading-[29px] min-[1400px]:max-w-none min-[1400px]:text-[19px] min-[1400px]:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              <Lines
                lines={[
                  "GEO looks at how publishers make content useful and",
                  "discoverable when AI systems generate answers from many",
                  "sources. It’s an evolving research term. It can’t promise inclusion,",
                  "citations or traffic.",
                ]}
              />
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "270ms" }}
            >
              <Link
                href="#what-geo-means"
                className="inline-flex h-14 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#00C8B8] px-[29px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Start from the beginning</span>
                <ArrowRightIcon className="size-[18px] shrink-0" />
              </Link>

              <TopicMenu topics={TOPICS} />
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative mx-auto aspect-[560/447] w-full max-w-[560px] overflow-hidden rounded-[20px] border border-white/15 shadow-[0_24px_60px_rgba(3,24,27,0.45)]"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src="/images/geo-guide/hero-laptop-world-map.webp"
              alt="Person using a laptop that shows a world map with numbered location pins"
              fill
              priority
              sizes="(min-width: 1400px) 560px, (min-width: 1280px) 500px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
