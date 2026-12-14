import Image from "next/image";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { INTRO, Lines } from "@/components/client-and-board-reports/ui";

export const IMG = "/images/improve-internal-links";

/** Section 1 — Hero (Improve internal links) */
export default function Hero() {
  return (
    <section className="w-full overflow-hidden rounded-b-[40px] bg-[radial-gradient(120%_120%_at_60%_30%,#0B474C_0%,#083A3F_45%,#06292D_100%)] lg:rounded-b-[80px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] xl:grid-cols-[1fr_500px] xl:gap-16 xl:pb-[118px] xl:pt-[118px] min-[1400px]:grid-cols-[1fr_540px]">
        <div className="flex flex-col items-start gap-5">
          <p className="animate-zq-fade-up border-l-[3px] border-[#00C8B8] pl-3.5 text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#5FE3D6]">
            Use cases / Plan &amp; optimize
          </p>
          <h1
            className="animate-zq-fade-up text-[44px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[74px]"
            style={{ animationDelay: "100ms" }}
          >
            <span className="sm:block">Improve the </span>
            <span className="sm:block">
              <span className="text-[#00C8B8]">links</span> between{" "}
            </span>
            <span className="sm:block">your pages.</span>
          </h1>
          <p
            className={`animate-zq-fade-up max-w-[620px] text-[#E3F1EF] xl:max-w-none ${INTRO}`}
            style={{ animationDelay: "220ms" }}
          >
            <Lines
              text={[
                "Help readers reach the right next page, and help search systems",
                "discover your URLs through genuine, crawlable links — guided by",
                "evidence and reviewed by a person, never auto-inserted.",
              ]}
            />
          </p>
          <div
            className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 whitespace-nowrap pt-3 sm:flex-nowrap"
            style={{ animationDelay: "340ms" }}
          >
            <PrimaryButton href="/#book-demo">Book a demo</PrimaryButton>
            <GhostButton href="#method">Read the method</GhostButton>
          </div>
        </div>

        <div
          className="animate-zq-fade-up relative aspect-[540/469] w-full max-w-[640px] overflow-hidden rounded-[20px] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.45)]"
          style={{ animationDelay: "420ms" }}
        >
          <Image
            src={`${IMG}/hero-laptop-on-desk.webp`}
            alt="A laptop showing a dark analytics dashboard on a wooden desk with a notebook and plants"
            fill
            preload
            sizes="(max-width: 1280px) 640px, 540px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
