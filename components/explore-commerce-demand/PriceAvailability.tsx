import Image from "next/image";
import { Reveal, SplitText } from "@/components/home";
import { CONTAINER } from "@/components/rank-tracking/ui";

const SEMANTICS = [
  {
    icon: "/images/explore-commerce-demand/icons/price-tag.svg",
    title: "Price semantics",
    chips: [
      "Currency",
      "Tax",
      "Shipping",
      "Promotions",
      "Seller & variant",
      "Timestamp",
    ],
  },
  {
    icon: "/images/explore-commerce-demand/icons/avail-clock.svg",
    title: "Availability semantics",
    chips: ["Channel", "Store / location", "As-of time", "Data staleness"],
  },
];

/** Section 08 — PRICE AVAIL (A price or a stock status is a moment, not a fact) */
export default function PriceAvailability() {
  return (
    <section className="w-full bg-white py-20 lg:py-[114px]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col gap-[14.875px]">
              <p className="text-[14px] font-semibold leading-[16.8px] text-[#0A766F]">
                / Price &amp; availability
              </p>
              <SplitText
                as="h2"
                lines={["A price or a stock status is", "a moment, not a fact"]}
                className="text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-[#07282C] sm:text-5xl sm:leading-[53.76px]"
              />
            </div>

            <div>
              <p className="max-w-[600px] text-lg leading-7 text-[#4A5F62] sm:text-[20px] sm:leading-[32px]">
                Both depend on context and time. Each carries its own stated
                <br className="hidden min-[1400px]:inline" /> context, and no
                checkout price or guaranteed delivery is
                <br className="hidden min-[1400px]:inline" /> implied.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="relative mt-12 h-[260px] w-full max-w-[610px] overflow-hidden rounded-[28px] shadow-[0_24px_60px_0_rgba(7,40,44,0.18)] sm:h-[360px] lg:mt-16"
            style={{
              backgroundImage:
                "linear-gradient(155deg, #0F5058 0%, #07282C 100%)",
            }}
          >
            <Image
              src="/images/explore-commerce-demand/price-spices-shelves.png"
              alt="Shelves holding jars of spices and seasonings"
              fill
              sizes="(max-width: 1024px) 100vw, 610px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {SEMANTICS.map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <article className="flex flex-col gap-[18px] rounded-[24px] border border-[#DCE8E8] bg-[#F4F8F8] p-7">
                <div className="flex items-center gap-3.5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#E0F4F1]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="size-[22px]"
                    />
                  </span>
                  <h3 className="text-[19px] font-bold leading-[24.7px] tracking-[-0.01em] text-[#07282C]">
                    {card.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {card.chips.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex h-[27px] items-center rounded-full bg-[#E0F4F1] px-3 text-[13px] font-bold leading-[16.57px] text-[#10535A]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
