import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

/** Section 2 — In plain language (Relative presence, inside a defined set) */
export default function PlainLanguage() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative h-[300px] overflow-hidden rounded-[32px] bg-[#0B3D44] sm:h-[440px]">
              <Image
                src={`${IMG}plain-language-whiteboard.webp`}
                alt="Team discussing share of voice at a whiteboard"
                fill
                sizes="(max-width: 1024px) 100vw, 588px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120} className="min-w-0">
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / In plain language
              </p>
              <SplitText
                as="h2"
                text="Relative presence, inside a defined set"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Share of Voice is a measure of relative visibility within a
                defined observation set. The answer depends on who and what was
                included.
              </p>
              <div className="mt-2 flex items-center gap-3.5 rounded-[18px] border border-[#00C8B8] bg-[#E0F4F1] px-[22px] py-[18px]">
                <Image
                  src={`${ICON}callout-info.svg`}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  className="size-7 shrink-0"
                />
                <p className="text-base font-semibold leading-[24px] text-[#07282C]">
                  Every share has a denominator. If the denominator is missing,
                  the share is blocked.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
