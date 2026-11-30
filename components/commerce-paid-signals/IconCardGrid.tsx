import type { ComponentType, SVGProps } from "react";
import { Reveal } from "@/components/home";
import { BG, IconCard, SECTION_Y, SectionHeader } from "@/components/ai-visibility/parts";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER } from "@/components/rank-tracking/ui";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Header + six small icon cards in three columns — glossary, safeguards. */
export default function IconCardGrid({
  eyebrow,
  title,
  intro,
  items,
  bg = "white",
}: {
  eyebrow: string;
  title: string;
  intro: string;
  items: { Icon: Icon; title: string; text: string }[];
  bg?: keyof typeof BG;
}) {
  return (
    <section className={`w-full ${BG[bg]} ${SECTION_Y}`}>
      <div className={CONTAINER}>
        <SectionHeader titleClassName={H2_FIT} eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70}>
              <IconCard {...item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
