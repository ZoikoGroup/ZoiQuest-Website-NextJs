import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const CHECKS = [
  {
    icon: "/images/explore-commerce-demand/icons/review-source.svg",
    title: "Source check",
    description: "Is the source right, and rights-cleared?",
  },
  {
    icon: "/images/explore-commerce-demand/icons/review-product.svg",
    title: "Product identity check",
    description: "Is it the same item and variant?",
  },
  {
    icon: "/images/explore-commerce-demand/icons/review-rights.svg",
    title: "Rights check",
    description: "Is this data allowed in this use?",
  },
  {
    icon: "/images/explore-commerce-demand/icons/review-claim.svg",
    title: "Claim check",
    description: "Does the wording say no more than the evidence?",
  },
];

/** Section 14 — REVIEW JOURNEY (Four checks before anyone acts) */
export default function ReviewJourney() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[88px]">
          <Reveal>
            <div>
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Human review
              </p>
              <SplitText
                as="h2"
                lines={["Four checks before", "anyone acts"]}
                className="mt-[15px] text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
              <p className="mt-4 text-lg leading-[32px] text-[#4A5F62] sm:text-[20px]">
                Who checks what, in order, before a recommendation is used.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex flex-col">
              {CHECKS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`flex items-center gap-[18px] border-t border-[#DCE8E8] py-[23px] ${
                    idx === CHECKS.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image src={item.icon} alt="" width={22} height={22} />
                  </div>
                  <div>
                    <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[24px] text-[#4A5F62]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
