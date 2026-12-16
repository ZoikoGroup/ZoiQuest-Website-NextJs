import Image from "next/image";
import Link from "next/link";
import TopicMenu from "@/components/seo-fundamentals/TopicMenu";
import { ArrowRightIcon } from "./icons";
import { CONTAINER, Lines, TOPICS } from "./ui";

/** Section 00 — HERO (AEO guide. How answer engines work.) */
export default function Hero() {
  return (
    <section
      // Not overflow-hidden: the "Jump to a topic" menu must be able to
      // extend past the image on small screens.
      className="relative w-full rounded-b-[40px] bg-[#062A2E] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(80% 70% at 50% 0%, #0B4A52 0%, #07363C 50%, #062A2E 100%)",
      }}
    >
      <div className={`${CONTAINER} relative pt-16 sm:pt-20 lg:pt-[76px]`}>
        <div className="flex flex-col items-center text-center">
          <p className="animate-zq-fade-up text-[13px] font-bold uppercase leading-[17px] tracking-[0.2em] text-[#5BE3D6]">
            Learn the fundamentals
          </p>

          {/* Exactly two lines: each is nowrap and the size is capped so the
              longer line (~12em wide) always fits the container. */}
          <h1
            className="animate-zq-fade-up mt-5 whitespace-nowrap text-[min(7.2vw,42px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-[46px] md:text-[56px] lg:text-[68px] xl:text-[72px] xl:leading-[76px]"
            style={{ animationDelay: "90ms" }}
          >
            <span className="block">AEO guide.</span>
            <span className="block text-[#00C8B8]">How answer engines work.</span>
          </h1>

          <p
            className="animate-zq-fade-up mt-6 max-w-[660px] text-base leading-7 text-white/85 sm:text-[17.5px] sm:leading-[29px] min-[1400px]:max-w-none min-[1400px]:text-[19px] min-[1400px]:leading-[32px]"
            style={{ animationDelay: "180ms" }}
          >
            <Lines
              lines={[
                "AEO is a common term for making content answer people's questions",
                "clearly and reliably, in search and AI assistant experiences. It's an",
                "industry label, not an official program, and nothing here can guarantee",
                "your page gets cited.",
              ]}
            />
          </p>

          <div
            className="animate-zq-fade-up mt-8 flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "270ms" }}
          >
            <Link
              href="#what-aeo-means"
              className="inline-flex h-14 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#00C8B8] px-[26px] text-[16px] font-bold leading-[21.86px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
            >
              <span>Start from the beginning</span>
              <ArrowRightIcon className="size-[18px] shrink-0" />
            </Link>

            <TopicMenu topics={TOPICS} />
          </div>
        </div>

        {/* The image sits flush with the bottom of the hero, as in the
            design. A small bottom radius on mobile keeps its corners inside
            the hero's rounded edge. */}
        <div
          className="animate-zq-fade-up relative mt-5 aspect-[1241/448] w-full overflow-hidden rounded-t-[16px] rounded-b-[8px] lg:rounded-b-none lg:rounded-t-[24px]"
          style={{ animationDelay: "200ms" }}
        >
          <Image
            src="/images/aeo-guide/hero-team-at-laptops.webp"
            alt="Colleagues working on laptops around a meeting table"
            fill
            priority
            sizes="(min-width: 1440px) 1240px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
