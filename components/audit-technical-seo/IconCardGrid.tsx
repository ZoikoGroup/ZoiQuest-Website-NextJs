import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Reveal, SplitText } from "@/components/home";
import { H2_FIT } from "@/components/content-opportunities/ui";
import { CONTAINER, Eyebrow } from "@/components/rank-tracking/ui";

export type IconCard = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
  href?: string;
};

const CARD = "block h-full rounded-[14px] border border-[#DCE8E8] bg-white px-5 py-5 transition-colors";

/** Six compact icon cards in a 3-column grid — failure classes, finding anatomy, toolkit. */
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
  items: IconCard[];
  bg?: "white" | "tint";
}) {
  return (
    <section className={`w-full ${bg === "white" ? "bg-white" : "bg-[#F4F8F8]"} py-20 lg:py-[114px]`}>
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-4">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SplitText as="h2" text={title} className={H2_FIT} />
            <p className="max-w-[780px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              {intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-4">
          {items.map(({ Icon, title: cardTitle, text, href }, i) => {
            const body = (
              <>
                <div className="flex items-center gap-2.5">
                  <Icon className="size-5 shrink-0 text-[#165258]" />
                  <p className="text-[15px] font-semibold text-[#0C2E30]">{cardTitle}</p>
                </div>
                <p className="mt-2 text-sm leading-[22px] text-[#466B6F]">{text}</p>
              </>
            );
            return (
              <Reveal key={cardTitle} delay={(i % 3) * 70}>
                {href ? (
                  <Link href={href} className={`${CARD} hover:border-[#00C8B8]`}>
                    {body}
                  </Link>
                ) : (
                  <div className={`${CARD} hover:border-[#9ED3CF]`}>{body}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
