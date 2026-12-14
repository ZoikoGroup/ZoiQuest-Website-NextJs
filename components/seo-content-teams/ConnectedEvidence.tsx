import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER, Eyebrow, H2 } from "@/components/rank-tracking/ui";

const EVIDENCES = [
  {
    icon: "/images/seo-content-teams/icons/evidence-intent.svg",
    title: "Keyword intent",
    text: (
      <>
        The questions and intents worth
        <br className="hidden sm:inline" /> covering.
      </>
    ),
  },
  {
    icon: "/images/seo-content-teams/icons/evidence-performance.svg",
    title: "Search performance",
    text: (
      <>
        Where you appear — and where you
        <br className="hidden sm:inline" /> don&apos;t.
      </>
    ),
  },
  {
    icon: "/images/seo-content-teams/icons/evidence-technical.svg",
    title: "Technical findings",
    text: (
      <>
        Crawl, index and site-health
        <br className="hidden sm:inline" /> conditions.
      </>
    ),
  },
  {
    icon: "/images/seo-content-teams/icons/evidence-ai.svg",
    title: "AI-answer context",
    text: "Mention and citation, kept distinct.",
  },
];

/** Section 3 — One picture (Four kinds of evidence, connected) */
export default function ConnectedEvidence() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="flex flex-col gap-[14.9px] pt-[2.5px]">
            <Eyebrow>One picture</Eyebrow>
            <SplitText
              as="h2"
              text="Four kinds of evidence, connected"
              className={H2}
            />
            <p className="max-w-[798px] pt-[1.1px] text-lg leading-7 text-[#51696B] sm:text-[20px] sm:leading-[32px]">
              The signals that usually live in four tools, brought together so
              you can see what
              <br className="hidden md:inline" /> deserves review next.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-[22px]">
          {EVIDENCES.map((item, i) => (
            <Reveal key={item.title} delay={i * 75}>
              <div className="flex flex-col gap-4">
                <div className="pb-[4.18px] pt-[6.01px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    className="size-[28px]"
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-[19.9px] font-bold leading-[21.48px] tracking-[-0.018em] text-[#0C2E30]">
                    {item.title}
                  </h3>
                  <p className="text-[17px] leading-[27.2px] text-[#284648]">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
