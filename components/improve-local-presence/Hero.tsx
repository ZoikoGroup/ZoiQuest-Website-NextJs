import Image from "next/image";
import Link from "next/link";

/** Section 02 — HERO (Improve local presence with evidence you can verify.) */
export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-b-[40px] lg:rounded-b-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 62.5% 70.7% at 78% 38%, #0B5A65 0%, #07424A 45%, #062A2E 100%)",
      }}
    >
      <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] lg:py-[114px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_440px] lg:gap-10 xl:grid-cols-[1fr_540px] xl:gap-[60px]">
          <div className="flex flex-col items-start">
            <div className="animate-zq-fade-up flex items-center gap-[14px]">
              <span
                aria-hidden="true"
                className="h-[22px] w-[3px] shrink-0 rounded-[2px] bg-[#00C8B8]"
              />
              <p className="text-[14px] font-bold uppercase leading-[17.85px] tracking-[0.2em] text-[#5BE3D6]">
                Local search research / method-first guide
              </p>
            </div>

            <h1 className="animate-zq-fade-up mt-6 text-[40px] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[64px] xl:text-[72px] xl:leading-[74.88px]">
              <span className="block text-white">Improve local</span>
              <span className="block text-white">presence with</span>
              <span className="block text-[#00C8B8]">evidence you can</span>
              <span className="block text-[#00C8B8]">verify.</span>
            </h1>

            <p
              className="animate-zq-fade-up mt-6 max-w-[600px] text-lg leading-7 text-white/85 sm:text-[20px] sm:leading-[32px]"
              style={{ animationDelay: "180ms" }}
            >
              Understand how local business identity, search intent, accurate
              <br className="hidden md:inline" /> website details and eligible
              source observations can reveal
              <br className="hidden md:inline" /> worthwhile next steps.
            </p>

            <div
              className="animate-zq-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "280ms" }}
            >
              <Link
                href="/#data-methodology"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-transparent bg-[#00C8B8] px-[29px] text-base font-semibold leading-none text-[#07282C] transition-colors hover:bg-[#19DAC9]"
              >
                <span>Explore methodology</span>
                <Image
                  src="/images/improve-local-presence/icons/arrow-dark.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="size-[18px] shrink-0"
                />
              </Link>

              <Link
                href="/#book-demo"
                className="inline-flex h-14 items-center justify-center rounded-full border border-white/35 bg-white/[0.07] px-[29px] text-base font-semibold leading-none text-white transition-colors hover:bg-white/15"
              >
                <span>Book a Demo</span>
              </Link>
            </div>
          </div>

          <div
            className="animate-zq-fade-up relative h-[320px] w-full overflow-hidden rounded-[28px] border border-white/[0.18] shadow-[0_30px_70px_0_rgba(0,0,0,0.35)] sm:h-[400px] lg:h-[469px]"
            style={{ animationDelay: "200ms" }}
          >
            <Image
              src="/images/improve-local-presence/hero-specimen.jpg"
              alt="Illustrative local search specimen with map pins and a result list"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
