import Image from "next/image";
import Link from "next/link";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

/** Section 1 — Hero (Market & Authority / Share of Voice) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 78% 38%, rgba(11, 90, 101, 1) 0%, rgba(7, 66, 74, 1) 45%, rgba(6, 42, 46, 1) 100%)",
      }}
    >
      <Image
        src={`${IMG}hero-bg.webp`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-[0.16]"
      />
      <Image
        src={`${ICON}hero-mask-pattern.svg`}
        alt=""
        fill
        unoptimized
        sizes="100vw"
        className="pointer-events-none object-cover"
      />

      <div className={`relative z-10 ${CONTAINER} py-16 sm:py-20 lg:py-[114px]`}>
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-10">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-5">
            <div className="animate-zq-fade-up flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase tracking-[0.2em] text-[#5BE3D6]">
                Market &amp; Authority / Share of Voice
              </p>
            </div>

            <h1
              className="animate-zq-fade-up text-[38px] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px] lg:leading-[74.88px]"
              style={{ animationDelay: "120ms" }}
            >
              Understand your share of visibility, with the{" "}
              <span className="text-[#00C8B8]">scope made clear.</span>
            </h1>

            <p
              className="animate-zq-fade-up max-w-[600px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "220ms" }}
            >
              Share of Voice describes relative presence within a defined set of
              search results or eligible AI-answer observations. The source,
              universe, competitors and period determine what any comparison
              means.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-4 pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="#method"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#00C8B8] px-7 text-base font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore the Methodology</span>
                <Image
                  src={`${ICON}arrow-dark.svg`}
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/7 px-7 text-base font-semibold leading-none text-white transition-colors hover:bg-white/15"
              >
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[300px] w-full shrink-0 overflow-hidden rounded-[24px] bg-[#0B3D44] shadow-[0_24px_60px_0_rgba(0,0,0,0.35)] sm:h-[360px] lg:h-[386px] lg:w-[475px]"
            style={{ animationDelay: "180ms" }}
          >
            <Image
              src={`${IMG}hero-presenting.webp`}
              alt="Colleague presenting visibility methodology"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 475px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
