import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const OUTCOMES = [
  {
    label: "Mention",
    icon: "/images/tools-templates/icons/obs-mention.svg",
  },
  {
    label: "Citation",
    icon: "/images/tools-templates/icons/obs-citation.svg",
  },
  {
    label: "Referral visit",
    icon: "/images/tools-templates/icons/obs-referral.svg",
  },
  {
    label: "Search rank",
    icon: "/images/tools-templates/icons/obs-rank.svg",
  },
];

/** Section 08 — Observing AI answers (Record what you saw, not a score) */
export default function ObservingAiAnswers() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[490px_1fr] lg:gap-10 min-[1400px]:grid-cols-[518px_658px] min-[1400px]:justify-between">
          <Reveal>
            <div className="flex flex-col">
              <p className="text-[14px] font-bold leading-[19.12px] text-[#0A6B66]">
                / Observing AI answers
              </p>

              <SplitText
                as="h2"
                lines={["Record what you saw,", "not a score"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0C2E30] sm:text-4xl lg:text-[48px] lg:leading-[53.76px]"
              />

              <p className="mt-4 text-[15px] leading-[24px] tracking-normal text-[#51696B] xl:text-[15.5px] min-[1400px]:text-[17px] lg:leading-[28.05px]">
                <span className="xl:whitespace-nowrap">
                  The answer observation log (AEO02) captures one answer at one
                </span>
                <br className="hidden xl:inline" />{" "}
                <span className="xl:whitespace-nowrap">
                  moment. AI answers change, so each entry is an observation,
                  not a
                </span>
                <br className="hidden xl:inline" /> ranking.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {OUTCOMES.map((item) => (
                  <div
                    key={item.label}
                    className="flex h-[45px] items-center gap-2 rounded-[12px] border border-[#E3ECEC] bg-white px-3.5"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="size-4 shrink-0"
                    />
                    <span className="text-[14px] leading-[19.12px] text-[#0C2E30]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-[14px] leading-[19.12px] text-[#51696B]">
                Four different outcomes. The log keeps them apart.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="relative aspect-[658/391] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/tools-templates/observing-answers.webp"
                alt="Recording distinct outcomes in an AI answer observation log"
                fill
                sizes="(min-width: 1400px) 658px, (min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
