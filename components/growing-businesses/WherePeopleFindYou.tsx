import Image from "next/image";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const SURFACES = [
  {
    icon: "/images/growing-businesses/icons/surface-search-results.svg",
    title: "Search results",
    text: "Classic search — keywords, pages and site health shape whether you appear.",
  },
  {
    icon: "/images/growing-businesses/icons/surface-local-discovery.svg",
    title: "Local discovery",
    text: "Maps and local results work differently from national search.",
  },
  {
    icon: "/images/growing-businesses/icons/surface-ai-answers.svg",
    title: "AI answers",
    text: "Generated answers may mention or cite you — a separate signal entirely.",
  },
];

/** Section 3 — Where people find you (Three places customers discover you) */
export default function WherePeopleFindYou() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="Where people find you"
          title="Three places customers discover you"
          intro="These surfaces behave differently — so the move that helps on one may not help on another."
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-[22px] lg:mt-16">
          {SURFACES.map((surface, i) => (
            <Reveal key={surface.title} delay={i * 80}>
              <div className="flex flex-col gap-2">
                <div className="py-1">
                  <Image
                    src={surface.icon}
                    alt=""
                    width={17}
                    height={17}
                    unoptimized
                    className="size-[17px]"
                  />
                </div>
                <h3 className="text-[19.9px] font-bold leading-[21.48px] tracking-[-0.018em] text-[#0C2E30]">
                  {surface.title}
                </h3>
                <p className="text-[17px] leading-[27.2px] text-[#284648]">
                  {surface.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
