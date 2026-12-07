import Image from "next/image";
import Link from "next/link";
import { SplitText } from "@/components/home";

/** Header — HERO (Explore commerce demand across search and shopping contexts.) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[140px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_420px] lg:gap-10 xl:grid-cols-[1fr_500px] xl:gap-[56px]">
          <div className="flex flex-col items-start">
            <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[0.12em] text-[#00C8B8]">
              Commerce research / evidence-qualified opportunities
            </p>

            <SplitText
              as="h1"
              immediate
              lines={[
                "Explore commerce",
                "demand across",
                "search and",
                "shopping contexts.",
              ]}
              className="mt-[19px] text-[40px] font-bold leading-[1.02] tracking-[-0.025em] text-[#0A3A40] sm:text-6xl lg:text-[60px] xl:text-[64px] min-[1400px]:text-[72px] min-[1400px]:leading-[73.44px]"
            />

            <p
              className="animate-zq-fade-up mt-[19px] max-w-[615px] text-lg leading-7 text-[#073D48] sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "260ms" }}
            >
              Learn which signals indicate shopper interest, what product data
              <br className="hidden min-[1400px]:inline" /> may need attention,
              and where evidence is not comparable.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "360ms" }}
            >
              <Link
                href="#methodology"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-transparent bg-[#00C8B8] px-6 text-base font-semibold leading-[25.6px] text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore approved methodology</span>
                <Image
                  src="/images/explore-commerce-demand/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center rounded-full border border-[#07282C] bg-white/[0.12] px-6 text-base font-semibold leading-[25.6px] text-[#0A3A40] backdrop-blur-[4px] transition-colors hover:bg-white/40"
              >
                <span>Request an evidence review</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[280px] w-full overflow-hidden rounded-[18px] border border-white/[0.12] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[340px] lg:h-[375px]"
            style={{ animationDelay: "200ms" }}
          >
            <Image
              src="/images/explore-commerce-demand/hero-research-team.png"
              alt="A team researching the questions behind AI discovery"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 500px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
