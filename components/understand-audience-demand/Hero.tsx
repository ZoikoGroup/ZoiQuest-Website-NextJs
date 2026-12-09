import Image from "next/image";
import { GhostButton, PrimaryButton } from "@/components/rank-tracking/ui";
import { INTRO, Lines } from "@/components/client-and-board-reports/ui";

export const IMG = "/images/understand-audience-demand";

/** Section 1 — Hero (Understand audience demand) */
export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden rounded-b-[40px] bg-[#0B4A4E] lg:rounded-b-[80px]">
      <Image
        src={`${IMG}/hero-background-office.webp`}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover opacity-[0.16]"
      />

      {/* The intro's longest line is ~658px, so the photo column stays at 480px until the full 1440px design width. */}
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-10 sm:py-20 lg:px-[100px] xl:grid-cols-[1fr_480px] xl:gap-5 xl:pb-[115px] xl:pt-[115px] min-[1440px]:grid-cols-[1fr_560px]">
        <div className="flex flex-col items-start gap-5">
          <p className="animate-zq-fade-up border-l-[3px] border-[#00C8B8] pl-3.5 text-[13px] font-semibold uppercase leading-[20.8px] tracking-[1.56px] text-[#5FE3D6]">
            Use cases / Plan &amp; optimize
          </p>
          <h1
            className="animate-zq-fade-up text-[44px] font-bold leading-[1.04] tracking-[-0.025em] text-white sm:text-6xl lg:text-[72px] lg:leading-[74px]"
            style={{ animationDelay: "100ms" }}
          >
            <span className="sm:block">Understand </span>
            <span className="sm:block">
              how <span className="text-[#00C8B8]">interest</span>{" "}
            </span>
            <span className="sm:block">changes across </span>
            <span className="sm:block">search and AI.</span>
          </h1>
          <p
            className={`animate-zq-fade-up mt-4 max-w-[660px] text-[#E3F1EF] xl:max-w-none ${INTRO}`}
            style={{ animationDelay: "220ms" }}
          >
            <Lines
              text={[
                "Audience demand shows up as needs and interests you can observe",
                "through qualified evidence — search interest, owned-property queries,",
                "AI questions and permissioned research. Each source measures a",
                "different part of the picture.",
              ]}
            />
          </p>
          <div
            className="animate-zq-fade-up flex flex-wrap items-center gap-3.5 whitespace-nowrap pt-3 sm:flex-nowrap"
            style={{ animationDelay: "340ms" }}
          >
            <PrimaryButton href="/#book-demo">Book a demo</PrimaryButton>
            <GhostButton href="#method">What counts as a request?</GhostButton>
          </div>
        </div>

        <div
          className="animate-zq-fade-up relative aspect-[560/447] w-full max-w-[640px] overflow-hidden rounded-[20px] shadow-[0_32px_64px_-20px_rgba(0,0,0,0.45)]"
          style={{ animationDelay: "420ms" }}
        >
          <Image
            src={`${IMG}/hero-analyst-at-laptop.webp`}
            alt="A woman working on a laptop at a long desk in a bright office"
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
