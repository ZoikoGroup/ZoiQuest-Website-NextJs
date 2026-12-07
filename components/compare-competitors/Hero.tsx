import Image from "next/image";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";

/** Section 1 — Hero (compare competitors on equal terms) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0A3A3E] lg:rounded-b-[80px]">
      <Image
        src="/images/compare-competitors/hero-background-city-night.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#0A3A3E]/[0.92]" />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 sm:px-10 sm:pt-20 lg:px-[100px] lg:pt-[128px]">
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-5 text-center">
          <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#8FE0D6]">
            Use case · Competitive discovery
          </p>
          <h1
            className="animate-zq-fade-up text-[36px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px]"
            style={{ animationDelay: "100ms" }}
          >
            <span className="lg:whitespace-nowrap">
              Compare competitors <span className="text-[#00C8B8]">on</span>
            </span>{" "}
            <span className="block text-[#00C8B8]">equal terms.</span>
          </h1>
          <p
            className="animate-zq-fade-up max-w-[640px] text-lg leading-8 text-[#CFE7E4]"
            style={{ animationDelay: "260ms" }}
          >
            Reveal real differences between relevant peers — with market
            context, clear measurement definitions and visible limitations — so
            a comparison is fair, not flattering.
          </p>
          <div
            className="animate-zq-fade-up flex flex-wrap items-center justify-center gap-3.5 pt-3"
            style={{ animationDelay: "380ms" }}
          >
            <PrimaryButton href="/#platform">Explore the platform</PrimaryButton>
            <GhostButton href="/#methodology">Review methodology</GhostButton>
          </div>
        </div>

        <div
          className="animate-zq-fade-up relative mt-11 h-[220px] overflow-hidden rounded-t-[18px] border border-b-0 border-white/20 sm:h-[300px] lg:h-[351px]"
          style={{ animationDelay: "460ms" }}
        >
          <Image
            src="/images/compare-competitors/hero-reviewing-visitor-activity.webp"
            alt="Two colleagues in a café reviewing a printed visitors-activity chart"
            fill
            sizes="(max-width: 1440px) 100vw, 1240px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
