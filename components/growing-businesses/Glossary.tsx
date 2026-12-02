import Image from "next/image";
import { Reveal } from "@/components/home";
import { SectionHeader } from "@/components/ai-visibility/parts";
import { CONTAINER, H2 } from "@/components/rank-tracking/ui";

const ICON = "/images/growing-businesses/icons/";

const GLOSSARY_ITEMS = [
  {
    icon: `${ICON}glossary-seo.svg`,
    title: "SEO",
    text: "Showing up in classic search results.",
  },
  {
    icon: `${ICON}glossary-aeo.svg`,
    title: "AEO",
    text: "Being used in answer engines' replies.",
  },
  {
    icon: `${ICON}glossary-geo.svg`,
    title: "GEO",
    text: "Discoverability across generative engines.",
  },
  {
    icon: `${ICON}glossary-local.svg`,
    title: "Local",
    text: "Maps and nearby results for your area.",
  },
  {
    icon: `${ICON}glossary-organic-paid.svg`,
    title: "Organic vs paid",
    text: "Earned placement versus advertising.",
  },
  {
    icon: `${ICON}glossary-evidence.svg`,
    title: "Evidence",
    text: "The source and context behind a claim.",
  },
];

/** Section 7 — In plain language (The words, without the jargon) */
export default function Glossary() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <SectionHeader
          eyebrow="In plain language"
          title="The words, without the jargon"
          intro="A quick, honest glossary so you can follow any conversation about visibility."
          titleClassName={H2}
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {GLOSSARY_ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 70}>
              <div className="flex h-full flex-col gap-1.5 rounded-[12px] border border-[#DCE8E8] bg-white p-[18px] transition-colors hover:border-[#9ED3CF]">
                <div className="flex items-center gap-[9px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={19}
                    height={19}
                    unoptimized
                    className="size-[19px] shrink-0"
                  />
                  <span className="text-[15px] font-semibold leading-6 text-[#284648]">
                    {item.title}
                  </span>
                </div>
                <p className="text-[13.5px] leading-[21.6px] text-[#284648]">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
