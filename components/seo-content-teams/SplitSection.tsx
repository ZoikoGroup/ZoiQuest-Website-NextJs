import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

const SPLIT_H2 =
  "text-3xl font-bold leading-[1.08] tracking-[-0.018em] text-[#0C2E30] sm:text-4xl lg:text-[40px] xl:text-[44px] min-[1400px]:text-[48px] min-[1400px]:leading-[51.84px]";

export interface SplitSectionProps {
  bg?: "white" | "tint";
  eyebrow: string;
  title?: string;
  lines?: string[];
  intro: ReactNode;
  points: string[];
  image: string;
  alt: string;
  imageSide?: "left" | "right";
}

/** Split text + checklist + rounded photo section matching the Figma layout. */
export default function SplitSection({
  bg = "white",
  eyebrow,
  title,
  lines,
  intro,
  points,
  image,
  alt,
  imageSide = "right",
}: SplitSectionProps) {
  const imageLeft = imageSide === "left";

  return (
    <section
      className={`w-full ${bg === "white" ? "bg-white" : "bg-[#F4F8F8]"} py-20 lg:py-[114px]`}
    >
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[56px]">
          <Reveal
            className={`min-w-0 ${imageLeft ? "lg:order-2" : ""}`}
            delay={imageLeft ? 120 : 0}
          >
            <div className="flex flex-col gap-[15px]">
              <Eyebrow>{eyebrow}</Eyebrow>
              <SplitText as="h2" text={title} lines={lines} className={SPLIT_H2} />
              <p className="max-w-[592px] pt-[1.2px] text-lg leading-7 text-[#51696B] lg:text-[16.5px] lg:leading-[27px] min-[1360px]:text-[18px] min-[1360px]:leading-[29px] min-[1420px]:text-[20px] min-[1420px]:leading-[32px]">
                {intro}
              </p>
              <ul className="mt-[21px] flex flex-col gap-[14px]">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15.5px] leading-[24.8px] text-[#284648]"
                  >
                    <Image
                      src="/images/seo-content-teams/icons/check-circle.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="mt-0.5 size-5 shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal
            className={imageLeft ? "lg:order-1" : ""}
            delay={imageLeft ? 0 : 120}
          >
            <div className="relative h-[300px] overflow-hidden rounded-[18px] sm:h-[444px]">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
