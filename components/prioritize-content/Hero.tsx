import Image from "next/image";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { INTRO, Lines } from "@/components/client-and-board-reports/ui";
import { IMG } from "./ui";

/** Section 1 — Hero (Prioritize content) */
export default function Hero() {
  return (
    <section className="w-full overflow-hidden rounded-b-[40px] bg-[linear-gradient(160deg,#0B3A3F_0%,#072B2F_100%)] lg:rounded-b-[80px]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 pt-16 text-center sm:px-10 sm:pt-20 lg:px-[100px] lg:pt-[128px]">
        <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#5FE3D6]">
          Use cases / Plan &amp; optimize
        </p>
        <h1
          className="animate-zq-fade-up mt-4 text-[40px] font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px]"
          style={{ animationDelay: "100ms" }}
        >
          <span className="lg:block">Prioritize content with </span>
          <span className="lg:block">
            <span className="text-[#00C8B8]">evidence</span>, not guesswork.
          </span>
        </h1>
        <p
          className={`animate-zq-fade-up mt-6 max-w-[640px] text-[#E3F1EF]/90 xl:max-w-none ${INTRO}`}
          style={{ animationDelay: "220ms" }}
        >
          <Lines
            text={[
              "Review intent, existing coverage, source quality and likely impact",
              "before choosing what to work on — so content decisions are",
              "grounded in evidence a person can inspect, never an opaque score.",
            ]}
          />
        </p>
        <div
          className="animate-zq-fade-up mt-9 flex flex-wrap items-center justify-center gap-3.5 whitespace-nowrap"
          style={{ animationDelay: "340ms" }}
        >
          <PrimaryButton href="/#book-demo">Book a demo</PrimaryButton>
          <GhostButton href="#method">Explore the method</GhostButton>
        </div>

        <div
          className="animate-zq-fade-up relative mt-[42px] aspect-[1241/351] min-h-[220px] w-full max-w-[1240px] overflow-hidden rounded-t-[20px]"
          style={{ animationDelay: "420ms" }}
        >
          <Image
            src={`${IMG}/hero-team-meeting.webp`}
            alt="Three colleagues in a meeting room, one smiling at the camera with hands clasped"
            fill
            preload
            sizes="(max-width: 1440px) 100vw, 1240px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
