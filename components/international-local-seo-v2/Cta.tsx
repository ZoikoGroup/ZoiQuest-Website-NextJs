import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { Eyebrow, GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";

/** Section 16 — Get started (understand every market on its own terms) */
export default function Cta() {
  return (
    <section className="w-full bg-white px-3 pb-12">
      <div className="relative mx-auto flex min-h-[460px] max-w-[1416px] items-center justify-center overflow-hidden rounded-[40px] bg-[#0A3A40] lg:min-h-[560px] lg:rounded-[80px]">
        <Image
          src="/images/international-local-seo-v2/cta-understand-every-market.webp"
          alt=""
          fill
          sizes="(max-width: 1440px) 100vw, 1416px"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[#07343A]/75" />

        <Reveal className="relative z-10 w-full">
          <div className="mx-auto flex max-w-[780px] flex-col items-center gap-4 px-6 py-16 text-center sm:px-12">
            <Eyebrow tone="dark">Get Started</Eyebrow>
            <SplitText
              as="h2"
              lines={["Understand every market on its", "own terms"]}
              className="text-3xl font-bold leading-[1.12] tracking-[-0.016em] text-white sm:text-5xl sm:leading-[54px] lg:[&>span]:whitespace-nowrap"
            />
            <p className="max-w-[720px] text-[17px] leading-[27.2px] text-[#CFE7E4] sm:text-lg sm:leading-[30px]">
              Actual languages, markets, search surfaces and data providers may
              vary by release. Check the approved coverage and methodology
              information.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3.5">
              <PrimaryButton href="#site-structure">Explore the methodology</PrimaryButton>
              <GhostButton href="/#book-demo">Book a demo</GhostButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
