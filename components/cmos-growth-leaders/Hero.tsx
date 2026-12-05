import Image from "next/image";
import Link from "next/link";
import { SplitText } from "@/components/home";

const HERO_FEATURES = [
  {
    icon: "/images/cmos-growth-leaders/icons/hero-see-shift.svg",
    title: "See the shift",
    text: "Search and AI, in one view.",
  },
  {
    icon: "/images/cmos-growth-leaders/icons/hero-decide-matters.svg",
    title: "Decide what matters",
    text: "Priorities, with their evidence.",
  },
  {
    icon: "/images/cmos-growth-leaders/icons/hero-defensible.svg",
    title: "Defensible",
    text: "Shareable explanations, not screenshots.",
  },
  {
    icon: "/images/cmos-growth-leaders/icons/hero-honest-uncertainty.svg",
    title: "Honest uncertainty",
    text: "Confidence and limits in view.",
  },
];

/** Section 0 — Hero (Solutions · CMOs & growth leaders) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#07282C] lg:rounded-b-[80px]">
      <div aria-hidden="true" className="absolute inset-0 bg-[#0A3A40]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(134deg, rgba(7, 40, 44, 0.94) 0%, rgba(10, 58, 64, 0.82) 45%, rgba(10, 58, 64, 0.42) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pt-[100.9px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-6 lg:pb-[64px] xl:grid-cols-[1fr_520px] min-[1440px]:grid-cols-[1fr_551px]">
          <div className="flex flex-col items-start gap-[19px]">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#8FE0D6]">
              Solutions · CMOs &amp; growth leaders
            </p>

            <SplitText
              as="h1"
              immediate
              lines={[
                "See the signals",
                "behind discovery",
                "and decide what",
                "matters.",
              ]}
              className="text-[36px] font-bold leading-[1.02] tracking-[-0.025em] text-white sm:text-6xl lg:text-[56px] lg:leading-[1.04] xl:text-[64px] min-[1440px]:text-[72px] min-[1440px]:leading-[73.44px]"
            />

            <p
              className="animate-zq-fade-up max-w-[600px] text-lg leading-7 text-[#CFE7E4] lg:text-[16.5px] lg:leading-[27px] xl:text-[18px] xl:leading-[29px] min-[1400px]:text-[20px] min-[1400px]:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              Connect search and AI-discovery context with market signals,
              <br className="hidden md:inline" /> source transparency and
              priorities your team can evaluate
              <br className="hidden md:inline" /> together.
            </p>

            <div
              className="animate-zq-fade-up flex flex-wrap items-center gap-[14px] pt-[0.9px]"
              style={{ animationDelay: "380ms" }}
            >
              <Link
                href="/#platform"
                className="inline-flex items-center gap-[9px] rounded-full border border-transparent bg-[#00C8B8] px-6 pb-[14.09px] pt-[13.5px] text-base font-semibold leading-[25.6px] text-[#07332F] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore the platform</span>
                <Image
                  src="/images/cmos-growth-leaders/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex items-center rounded-full border border-white/35 bg-white/12 px-6 pb-[14.09px] pt-[13.5px] text-base font-semibold leading-[25.6px] text-white backdrop-blur-[4px] transition-colors hover:bg-white/20"
              >
                <span>Book a demo</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up w-full max-w-[551px] rounded-[18px] border border-white/14 bg-white/5 p-4"
            style={{ animationDelay: "200ms" }}
          >
            <div
              className="relative h-[340px] w-full overflow-hidden rounded-[28px] border border-white/18 shadow-[0_30px_70px_0_rgba(0,0,0,0.35)] sm:h-[460px] xl:h-[560px]"
              style={{
                backgroundImage:
                  "linear-gradient(159deg, rgba(15, 80, 88, 1) 0%, rgba(7, 40, 44, 1) 100%)",
              }}
            >
              <Image
                src="/images/cmos-growth-leaders/hero-office-collaboration.png"
                alt="Colleagues gathered around a laptop in a bright office"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 518px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-6 border-t border-white/12 py-10 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:gap-[20px] lg:py-[44px]">
          {HERO_FEATURES.map(({ icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="mt-[1px] flex size-[22px] shrink-0 items-center justify-center">
                <Image
                  src={icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="size-[22px]"
                />
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="text-[15px] font-bold leading-[16.2px] tracking-[-0.018em] text-white">
                  {title}
                </p>
                <p className="text-[13px] leading-[20.8px] text-[#9FC9C5]">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
