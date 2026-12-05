import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const DECISIONS = [
  {
    num: "1",
    icon: "/images/explore-commerce-demand/icons/decision-content.svg",
    title: "Improve product content",
    description: "Descriptive attributes and clearer copy.",
    badge: "Content",
  },
  {
    num: "2",
    icon: "/images/explore-commerce-demand/icons/decision-feed.svg",
    title: "Inspect feed hygiene",
    description: "Check required and recommended fields.",
    badge: "Catalog",
  },
  {
    num: "3",
    icon: "/images/explore-commerce-demand/icons/decision-variants.svg",
    title: "Validate variants",
    description: (
      <>
        Make sure each variant is distinct and
        <br className="hidden min-[1400px]:inline" /> consistent.
      </>
    ),
    badge: "Catalog",
  },
  {
    num: "4",
    icon: "/images/explore-commerce-demand/icons/decision-rights.svg",
    title: "Request authorized data",
    description: "Ask for first-party data you’re allowed to use.",
    badge: "Rights",
  },
  {
    num: "5",
    icon: "/images/explore-commerce-demand/icons/decision-wait.svg",
    title: "Hold the comparison",
    description: "Evidence isn’t comparable yet.",
    badge: "Wait",
  },
];

/** Section 11 — DECISIONS (Five sensible next moves) */
export default function OpportunityTaxonomy() {
  return (
    <section className="w-full bg-[#F4F8F8] py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-[88px]">
          <Reveal>
            <div>
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Opportunity taxonomy
              </p>
              <SplitText
                as="h2"
                text="Five sensible next moves"
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="mt-[17px] text-lg leading-[32px] text-[#4A5F62] sm:text-[20px]">
                The outcome of a review is advice for a person, never an
                <br className="hidden min-[1400px]:inline" /> action taken for
                you.
              </p>

              <div className="relative mt-8 h-[280px] w-full overflow-hidden rounded-[28px] bg-linear-to-br from-[#0F5058] to-[#07282C] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[347px]">
                <Image
                  src="/images/explore-commerce-demand/decisions-product-labels.png"
                  alt="Woman checking product labels in a shop"
                  fill
                  sizes="(min-width: 1024px) 576px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col gap-3">
              {DECISIONS.map((item) => (
                <div
                  key={item.num}
                  className="flex items-center gap-4 rounded-[18px] border border-[#DCE8E8] bg-white px-6 py-[21px]"
                >
                  <span className="w-5 shrink-0 text-[14px] font-bold leading-[17.85px] text-[#0A766F]">
                    {item.num}
                  </span>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image src={item.icon} alt="" width={22} height={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-[24px] text-[#4A5F62]">
                      {item.description}
                    </p>
                  </div>

                  <span className="inline-flex h-[27px] shrink-0 items-center rounded-[8px] bg-[#E0F4F1] px-2.5 text-[12px] font-bold uppercase leading-[15.3px] tracking-[0.04em] text-[#10535A]">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
