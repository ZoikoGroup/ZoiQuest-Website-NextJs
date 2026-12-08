import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const IMG = "/images/share-of-voice/";
const ICON = "/images/share-of-voice/icons/";

/** Section 9 — Does it add up to 100%? (Not always, and that is correct) */
export default function OverlapTotal() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="min-w-0">
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold leading-[16.8px] text-[#0A766F]">
                / Does it add up to 100%?
              </p>
              <SplitText
                as="h2"
                text="Not always, and that is correct"
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Several brands can appear in one AI answer, so independently
                calculated mention shares can overlap and total more than 100%.
              </p>
              <div className="mt-2 flex items-center gap-3.5 rounded-[18px] border border-[#00C8B8] bg-[#E0F4F1] px-[22px] py-[18px]">
                <Image
                  src={`${ICON}overlap-callout.svg`}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  className="size-7 shrink-0"
                />
                <p className="text-base font-semibold leading-[24px] text-[#07282C]">
                  A total of 100% is only implied under a declared, mutually
                  exclusive aggregation method.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative h-[300px] overflow-hidden rounded-[32px] bg-[#0B3D44] sm:h-[440px]">
              <Image
                src={`${IMG}overlap-products-shelf.webp`}
                alt="Several products on a shelf"
                fill
                sizes="(max-width: 1024px) 100vw, 588px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
