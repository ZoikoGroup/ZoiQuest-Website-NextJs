import Image from "next/image";
import { PrimaryButton } from "@/components/rank-tracking/ui";
import { IMG, INTRO, Lines, OutlineButton } from "./ui";

/** Section 1 — Hero (Client & Board Reports) */
export default function Hero() {
  return (
    <section className="w-full overflow-hidden rounded-b-[40px] bg-[#EAF4F3] lg:rounded-b-[80px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-10 sm:py-20 xl:grid-cols-[1fr_440px] xl:gap-16 min-[1400px]:grid-cols-[1fr_500px] lg:px-[100px] lg:pb-[150px] lg:pt-[130px]">
        <div className="flex flex-col items-start gap-5">
          <p className="animate-zq-fade-up text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#00C8B8]">
            Measure &amp; report / Reviewed before it is read
          </p>
          <h1
            className="animate-zq-fade-up text-[44px] font-bold leading-[1.04] tracking-[-0.025em] text-[#0C2E30] sm:text-6xl lg:text-[64px] lg:leading-[68px]"
            style={{ animationDelay: "100ms" }}
          >
            Client &amp; Board <span className="block text-[#00C8B8]">Reports</span>
          </h1>
          <p
            className={`animate-zq-fade-up max-w-[540px] text-[#0C2E30]/85 xl:max-w-none ${INTRO}`}
            style={{ animationDelay: "220ms" }}
          >
            <Lines
              text={[
                "Turn discovery evidence into reviews and decisions that",
                "stakeholders can examine.",
              ]}
            />
          </p>
          <div
            className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 whitespace-nowrap pt-3 sm:flex-nowrap"
            style={{ animationDelay: "340ms" }}
          >
            <PrimaryButton href="/#book-demo">Request a reporting walkthrough</PrimaryButton>
            <OutlineButton href="/#data-methodology">Explore methodology</OutlineButton>
          </div>
        </div>

        <div
          className="animate-zq-fade-up relative aspect-[500/373] w-full max-w-[640px] overflow-hidden rounded-[20px] border border-white shadow-[0_32px_64px_-24px_rgba(8,41,46,0.4)]"
          style={{ animationDelay: "420ms" }}
        >
          <Image
            src={`${IMG}/hero-reviewing-report-printouts.webp`}
            alt="Two colleagues passing printed reports with charts across a desk"
            fill
            preload
            sizes="(max-width: 1280px) 640px, 500px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
