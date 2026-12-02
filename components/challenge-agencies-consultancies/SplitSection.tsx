import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow, H2 } from "@/components/rank-tracking/ui";

export interface SplitSectionProps {
  bg?: "white" | "tint";
  eyebrow: string;
  title?: string;
  lines?: string[];
  intro: string;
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal
            className={`min-w-0 ${imageLeft ? "lg:order-2" : ""}`}
            delay={imageLeft ? 120 : 0}
          >
            <div className="flex flex-col gap-4">
              <Eyebrow>{eyebrow}</Eyebrow>
              <SplitText as="h2" text={title} lines={lines} className={H2} />
              <p className="text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
                {intro}
              </p>
              <ul className="mt-4 flex flex-col gap-3.5">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15.5px] leading-[24.8px] text-[#284648]"
                  >
                    <Image
                      src="/images/challenge-agencies-consultancies/icons/check-circle.svg"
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
