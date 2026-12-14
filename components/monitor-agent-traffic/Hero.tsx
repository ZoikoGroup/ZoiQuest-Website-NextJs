import Image from "next/image";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { INTRO, Lines } from "@/components/client-and-board-reports/ui";

export const IMG = "/images/monitor-agent-traffic";

/** Section 1 — Hero (Monitor Agent Traffic) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0B3D42] lg:rounded-b-[80px]">
      <Image
        src={`${IMG}/hero-background-dashboard.webp`}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover opacity-[0.16]"
      />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] xl:grid-cols-[1fr_520px] xl:gap-16 xl:pb-[115px] xl:pt-[114px] min-[1400px]:grid-cols-[1fr_560px]">
        <div className="flex flex-col items-start gap-5">
          <p className="animate-zq-fade-up border-l-[3px] border-[#00C8B8] pl-3.5 text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#5FE3D6]">
            Measure &amp; report / Observed, verified or unknown
          </p>
          <h1
            className="animate-zq-fade-up text-[44px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[76px]"
            style={{ animationDelay: "100ms" }}
          >
            Monitor <span className="text-[#00C8B8]">Agent</span>{" "}
            <span className="block text-[#00C8B8]">Traffic</span>
          </h1>
          <p
            className={`animate-zq-fade-up max-w-[580px] text-[#E3F1EF] xl:max-w-none ${INTRO}`}
            style={{ animationDelay: "220ms" }}
          >
            <Lines
              text={[
                "Understand which automated requests can be observed and",
                "qualified, without confusing crawler activity with visits, AI",
                "citations or business outcomes.",
              ]}
            />
          </p>
          <div
            className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 whitespace-nowrap pt-3 sm:flex-nowrap"
            style={{ animationDelay: "340ms" }}
          >
            <PrimaryButton href="/#book-demo">Book a demo</PrimaryButton>
            <GhostButton href="#request-not-visit">What counts as a request?</GhostButton>
          </div>
        </div>

        <div
          className="animate-zq-fade-up relative aspect-[560/447] w-full max-w-[640px] overflow-hidden rounded-[20px] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.45)]"
          style={{ animationDelay: "420ms" }}
        >
          <Image
            src={`${IMG}/hero-analyst-reviewing-dashboard.webp`}
            alt="An analyst holding a printed report in front of a monitor showing a traffic dashboard"
            fill
            preload
            sizes="(max-width: 1280px) 640px, 560px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
