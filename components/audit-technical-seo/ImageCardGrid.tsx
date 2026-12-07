import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

export type ImageCard = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  image: string;
  alt: string;
};

/** Four photo cards with an icon badge — questions, scenarios and audience. */
export default function ImageCardGrid({
  eyebrow,
  title,
  items,
  bg = "white",
}: {
  eyebrow: string;
  title: string;
  items: ImageCard[];
  bg?: "white" | "tint";
}) {
  return (
    <section className={`w-full ${bg === "white" ? "bg-white" : "bg-[#F4F8F8]"} py-20 lg:py-[114px]`}>
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SplitText as="h2" text={title} className={H2_FIT} />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {items.map(({ Icon, title: cardTitle, text, image, alt }, i) => (
            <Reveal key={cardTitle} delay={i * 80}>
              <article className="group h-full overflow-hidden rounded-[18px] border border-[#DCE8E8] bg-white transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(7,40,44,0.3)]">
                <div className="relative h-[200px] overflow-hidden">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 293px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-3.5 left-3.5 flex size-11 items-center justify-center rounded-xl bg-white text-[#0C2E30] shadow-sm">
                    <Icon className="size-5" />
                  </span>
                </div>
                <div className="px-6 pb-7 pt-6">
                  <h3 className="text-lg font-semibold text-[#0C2E30]">{cardTitle}</h3>
                  <p className="mt-2.5 text-[15px] leading-6 text-[#51696B]">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
